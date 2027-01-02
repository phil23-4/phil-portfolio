import { useState } from "react";
import {
  LIGHTHOUSE_CAPTION,
  lighthouseAudits,
  lighthouseMetrics,
} from "../data/lighthouse";

/**
 * Interactive comparison of the Lighthouse scores behind the case studies.
 * The numbers live in src/data/lighthouse.js so the chart and the per-project
 * metric blocks can never drift apart.
 */
export default function LighthouseChart() {
  const [activeKey, setActiveKey] = useState(lighthouseMetrics[0].key);
  const activeMetric = lighthouseMetrics.find(
    (metric) => metric.key === activeKey
  );

  return (
    <section aria-labelledby="audit-title" className="mt-20 sm:mt-24">
      <hr className="rule" />

      <div className="mt-12 flex flex-wrap items-end justify-between gap-6 sm:mt-14">
        <div>
          <h3 id="audit-title" className="label">
            Measured on the live deployments
          </h3>
          <p className="mt-4 max-w-xl leading-7 text-muted-foreground">
            The two deployed projects were audited with Lighthouse. Pick a
            category to compare them.
          </p>
        </div>

        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Lighthouse category"
        >
          {lighthouseMetrics.map((metric) => (
            <button
              key={metric.key}
              type="button"
              className={`pill ${activeKey === metric.key ? "text-highlight" : ""}`}
              aria-pressed={activeKey === metric.key}
              onClick={() => setActiveKey(metric.key)}
            >
              {metric.label}
            </button>
          ))}
        </div>
      </div>

      <dl className="mt-10 flex flex-col gap-7">
        {lighthouseAudits.map((audit) => (
          <div key={audit.slug}>
            <div className="flex items-baseline justify-between gap-4">
              <dt className="text-foreground">{audit.name}</dt>
              <dd className="display text-2xl text-foreground">
                {audit[activeKey]}
                <span className="ml-0.5 text-sm text-faint">/100</span>
              </dd>
            </div>
            <div
              className="mt-3 h-2.5 overflow-hidden rounded-full bg-secondary"
              aria-hidden="true"
            >
              <div
                className="h-full rounded-full bg-chart-1 transition-[width] duration-700 ease-out"
                style={{ width: `${audit[activeKey]}%` }}
              />
            </div>
          </div>
        ))}
      </dl>

      <p className="mt-8 text-sm text-faint" role="note">
        {activeMetric.label}: {LIGHTHOUSE_CAPTION}
      </p>
    </section>
  );
}
