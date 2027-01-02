#!/usr/bin/env python3
"""Render the monthly-revenue bar chart used by the retail demand write-up.

Reads the same dataset as retail-trends.py and writes
public/analysis/retail-monthly-revenue.svg, so the figure in the write-up can be
regenerated rather than only admired.

Not part of the site build.

Requires: python3 with pandas and openpyxl (pip install pandas openpyxl).

Usage:
    python3 scripts/analysis/monthly-revenue-chart.py            # downloads the dataset if absent
    python3 scripts/analysis/monthly-revenue-chart.py data.xlsx  # or point it at a local copy
"""

from __future__ import annotations

import importlib.util
import sys
from pathlib import Path

W, H = 1200, 560
LEFT, RIGHT, TOP, BOTTOM = 96, 40, 48, 104
AXIS_MAX = 1_600_000
STEP = 400_000

MONTHS = {
    "01": "Jan", "02": "Feb", "03": "Mar", "04": "Apr",
    "05": "May", "06": "Jun", "07": "Jul", "08": "Aug",
    "09": "Sep", "10": "Oct", "11": "Nov", "12": "Dec",
}

HERE = Path(__file__).resolve().parent
OUTPUT = HERE.parents[1] / "public" / "analysis" / "retail-monthly-revenue.svg"


def load_analysis():
    """Import retail-trends.py, whose hyphenated name blocks a normal import."""
    spec = importlib.util.spec_from_file_location(
        "retail_trends", HERE / "retail-trends.py"
    )
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def money(value: float) -> str:
    if value == 0:
        return "£0"
    if value >= 1_000_000:
        return f"£{value / 1_000_000:.1f}M"
    return f"£{int(value / 1000)}k"


def x_label(month: str) -> str:
    year, mm = month.split("-")
    return f"{MONTHS[mm]} {year[2:]}"


def render(months: list[dict]) -> str:
    plot_w = W - LEFT - RIGHT
    plot_h = H - TOP - BOTTOM
    slot = plot_w / len(months)
    bar_w = slot * 0.62

    parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" '
        f'width="{W}" height="{H}" role="img" '
        f'aria-label="Revenue by month from December 2010 to December 2011">',
        f'<rect width="{W}" height="{H}" fill="#fbfaf7"/>',
        '<g font-family="Inter, -apple-system, Segoe UI, Helvetica, Arial, sans-serif">',
    ]

    value = 0
    while value <= AXIS_MAX:
        y = TOP + plot_h - value / AXIS_MAX * plot_h
        parts.append(
            f'<line x1="{LEFT}" y1="{y:.1f}" x2="{LEFT + plot_w}" y2="{y:.1f}" '
            'stroke="#e6e2da" stroke-width="1"/>'
        )
        parts.append(
            f'<text x="{LEFT - 16}" y="{y + 6:.1f}" text-anchor="end" '
            f'font-size="17" fill="#6a665d">{money(value)}</text>'
        )
        value += STEP

    for index, month in enumerate(months):
        height = month["revenue"] / AXIS_MAX * plot_h
        x = LEFT + index * slot + (slot - bar_w) / 2
        # The final month is a stub, so it is drawn lighter than the rest.
        fill = "#b7c7bf" if month["partial"] else "#3d6857"
        parts.append(
            f'<rect x="{x:.1f}" y="{TOP + plot_h - height:.1f}" width="{bar_w:.1f}" '
            f'height="{height:.1f}" rx="3" fill="{fill}"/>'
        )
        parts.append(
            f'<text x="{LEFT + index * slot + slot / 2:.1f}" '
            f'y="{TOP + plot_h + 36:.1f}" text-anchor="middle" font-size="18" '
            f'fill="#6a665d">{x_label(month["month"])}</text>'
        )

    parts.append("</g>")
    parts.append("</svg>")
    return "\n".join(parts) + "\n"


def main() -> None:
    args = sys.argv[1:]
    retail = load_analysis()
    path = Path(args[0]) if args else retail.download()

    sales, _ = retail.clean(retail.load(path))

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_text(render(retail.monthly(sales)), encoding="utf-8")
    print(f"wrote {OUTPUT.relative_to(HERE.parents[1])}")


if __name__ == "__main__":
    main()
