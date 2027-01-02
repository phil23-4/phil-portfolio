#!/usr/bin/env python3
"""Demand analysis of a public retail dataset.

This is the method behind the consumer-trends and demand-forecasting work on the
résumé, reproduced on an open dataset so every number in the accompanying
write-up (writing/rebuilding-a-retail-demand-analysis) can be checked and re-run.

Source: UCI Machine Learning Repository, "Online Retail" (dataset 352) — every
transaction of a UK-based, non-store online giftware retailer between
2010-12-01 and 2011-12-09, 541,909 rows.
https://archive.ics.uci.edu/dataset/352/online+retail

Not part of the site build. It is kept here so the analysis is reproducible.

Requires: python3 with pandas and openpyxl (pip install pandas openpyxl).

Usage:
    python3 scripts/analysis/retail-trends.py              # downloads the dataset if absent
    python3 scripts/analysis/retail-trends.py data.xlsx    # or point it at a local copy
    python3 scripts/analysis/retail-trends.py --json       # machine-readable summary
"""

from __future__ import annotations

import json
import sys
import tempfile
import urllib.request
import zipfile
from pathlib import Path

import pandas as pd

DATASET_URL = "https://archive.ics.uci.edu/static/public/352/online+retail.zip"
CURRENCY = "GBP"


def download() -> Path:
    """Fetch the UCI archive once and return the path to the xlsx inside it."""
    cache = Path(tempfile.gettempdir()) / "online-retail"
    cache.mkdir(exist_ok=True)
    archive = cache / "online+retail.zip"

    if not archive.exists():
        print(f"downloading {DATASET_URL} ...", file=sys.stderr)
        urllib.request.urlretrieve(DATASET_URL, archive)

    with zipfile.ZipFile(archive) as zf:
        name = next(n for n in zf.namelist() if n.lower().endswith(".xlsx"))
        extracted = cache / name
        if not extracted.exists():
            zf.extract(name, cache)

    return extracted


def load(path: Path) -> pd.DataFrame:
    df = pd.read_excel(path, dtype={"InvoiceNo": str, "StockCode": str})
    df["InvoiceDate"] = pd.to_datetime(df["InvoiceDate"])
    df["Revenue"] = df["Quantity"] * df["UnitPrice"]
    return df


def clean(df: pd.DataFrame) -> tuple[pd.DataFrame, dict]:
    """Keep genuine sales lines; drop cancellations, returns and bad prices.

    'C'-prefixed invoices are cancellations and carry negative quantities; rows
    with a non-positive quantity or price are corrections and free/void lines.
    Both distort demand and are excluded from the analysis set.
    """
    cancellations = df["InvoiceNo"].astype(str).str.startswith("C")
    bad_qty = df["Quantity"] <= 0
    bad_price = df["UnitPrice"] <= 0
    dropped = df[cancellations | bad_qty | bad_price]

    kept = df[~(cancellations | bad_qty | bad_price)].copy()

    stats = {
        "raw_rows": int(len(df)),
        "sales_rows": int(len(kept)),
        "dropped_rows": int(len(dropped)),
        "cancellation_lines": int(cancellations.sum()),
        "missing_customer_lines": int(kept["CustomerID"].isna().sum()),
    }
    return kept, stats


def totals(df: pd.DataFrame) -> dict:
    return {
        "currency": CURRENCY,
        "first_date": str(df["InvoiceDate"].min().date()),
        "last_date": str(df["InvoiceDate"].max().date()),
        "revenue": round(float(df["Revenue"].sum()), 2),
        "invoices": int(df["InvoiceNo"].nunique()),
        "products": int(df["StockCode"].nunique()),
        "customers": int(df["CustomerID"].nunique()),
        "countries": int(df["Country"].nunique()),
        "average_order_value": round(
            float(df.groupby("InvoiceNo")["Revenue"].sum().mean()), 2
        ),
        "lines_per_order": round(float(df.groupby("InvoiceNo").size().mean()), 2),
    }


def monthly(df: pd.DataFrame) -> list[dict]:
    by_month = df.groupby(df["InvoiceDate"].dt.to_period("M"))["Revenue"].sum()
    last = df["InvoiceDate"].max()
    return [
        {
            "month": str(period),
            "revenue": round(float(value), 2),
            # The final month is a stub: the dataset stops on the 9th.
            "partial": period == last.to_period("M"),
        }
        for period, value in by_month.items()
    ]


def weekday(df: pd.DataFrame) -> list[dict]:
    by_day = df.groupby(df["InvoiceDate"].dt.day_name())["Revenue"].sum()
    order = [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
    ]
    return [
        {"day": day, "revenue": round(float(by_day.get(day, 0.0)), 2)}
        for day in order
    ]


def hourly(df: pd.DataFrame) -> list[dict]:
    by_hour = df.groupby(df["InvoiceDate"].dt.hour)["Revenue"].sum()
    return [
        {"hour": int(hour), "revenue": round(float(value), 2)}
        for hour, value in by_hour.items()
    ]


def top_products(df: pd.DataFrame, n: int = 5) -> list[dict]:
    ranked = (
        df.groupby(["StockCode"])
        .agg(revenue=("Revenue", "sum"), description=("Description", "first"))
        .sort_values("revenue", ascending=False)
        .head(n)
    )
    return [
        {
            "stock_code": str(code),
            "description": (str(row.description)[:60] if pd.notna(row.description) else ""),
            "revenue": round(float(row.revenue), 2),
        }
        for code, row in ranked.iterrows()
    ]


def abc(df: pd.DataFrame) -> dict:
    """Classify SKUs by revenue contribution (Pareto / ABC inventory logic)."""
    by_sku = df.groupby("StockCode")["Revenue"].sum().sort_values(ascending=False)
    total = float(by_sku.sum())
    cumulative = by_sku.cumsum() / total
    skus = len(by_sku)

    def share_to_cover(threshold: float) -> dict:
        count = int((cumulative < threshold).sum()) + 1
        return {
            "sku_count": count,
            "sku_share": round(count / skus * 100, 1),
            "revenue_share": threshold,
        }

    return {
        "total_skus": skus,
        "cover_50": share_to_cover(0.50),
        "cover_80": share_to_cover(0.80),
        "cover_95": share_to_cover(0.95),
    }


def _mape(actual: pd.Series, predicted: pd.Series) -> float:
    mask = actual > 0
    return round(float((abs(actual[mask] - predicted[mask]) / actual[mask]).mean() * 100), 1)


def forecast(df: pd.DataFrame, horizon: int = 28) -> dict:
    """Back-test daily demand: a weekday-seasonal model against naive baselines.

    Trains on everything before the final `horizon` days, predicts those days,
    and reports mean absolute percentage error for each method.
    """
    daily = (
        df.groupby(df["InvoiceDate"].dt.normalize())["Revenue"]
        .sum()
        .asfreq("D", fill_value=0.0)
    )
    train, test = daily.iloc[:-horizon], daily.iloc[-horizon:]

    weekday_mean = train.groupby(train.index.dayofweek).mean()
    models = {
        "naive (last value)": pd.Series(train.iloc[-1], index=test.index),
        "seasonal naive (7 days)": daily.shift(7).loc[test.index],
        "weekday mean": test.index.dayofweek.map(weekday_mean).astype(float),
    }

    return {
        "horizon_days": horizon,
        "test_first": str(test.index.min().date()),
        "test_last": str(test.index.max().date()),
        "mape": {name: _mape(test, values) for name, values in models.items()},
    }


def main() -> None:
    args = [a for a in sys.argv[1:] if a != "--json"]
    path = Path(args[0]) if args else download()

    raw = load(path)
    sales, cleaning = clean(raw)
    summary = {
        "cleaning": cleaning,
        "totals": totals(sales),
        "monthly": monthly(sales),
        "weekday": weekday(sales),
        "hourly": hourly(sales),
        "top_products": top_products(sales),
        "abc": abc(sales),
        "forecast": forecast(sales),
    }
    print(json.dumps(summary, indent=2))


if __name__ == "__main__":
    main()
