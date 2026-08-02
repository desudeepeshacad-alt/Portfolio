import { SectionHeading } from "./SectionHeading.jsx";
import Reveal from "./Reveal.jsx";
import TiltCard from "./TiltCard.jsx";

const roles = [
  {
    company: "Insurge AI",
    title: "AI/ML Engineer",
    location: "Remote",
    when: "May 2026 — July 2026",
    points: [
      "Scraped firmographic data at scale across 3,775 B2B SaaS companies in 6 revenue/headcount cohorts, building a resilient Selenium scraper with dynamic pagination and JS-based click fallbacks.",
      "Automated lead qualification by scoring 6 buying-intent signals per company with dual-verification accuracy, architecting an LLM-vision pipeline (Gemini + Playwright) cross-checked against a rule-based parser to suppress false positives.",
      "Built zero-touch BI reporting for stakeholders, eliminating manual reconciliation across 3,775+ leads via a Google Sheets pipeline with deduplication and upsert logic.",
      "Cut processing time 3.7x (63 vs. 232 min) at 99.6% success by designing a thread-pooled concurrent pipeline with built-in cost/performance telemetry across 1,375 evaluations.",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-20 border-t border-[var(--color-line)]"
    >
      <SectionHeading eyebrow="IN THE FIELD" title="Experience" center />

      <div className="mt-10 flex flex-col gap-6 max-w-3xl mx-auto">
        {roles.map((r, i) => (
          <Reveal key={r.company} delay={i * 100}>
            <TiltCard
              maxTilt={3}
              className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] shadow-sm p-6 md:p-7"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold">{r.title}</h3>
                  <p className="text-sm font-semibold text-[var(--color-accent)] mt-0.5">
                    {r.company}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1 shrink-0">
                  <span className="mono text-[11px] text-[var(--color-muted)] whitespace-nowrap">
                    {r.when}
                  </span>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-[var(--color-surface-2)] text-[var(--color-muted)]">
                    {r.location}
                  </span>
                </div>
              </div>

              <ul className="mt-4 flex flex-col gap-2.5">
                {r.points.map((pt, j) => (
                  <li
                    key={j}
                    className="flex gap-2.5 text-sm text-[var(--color-muted)] leading-relaxed"
                  >
                    <span className="text-[var(--color-accent)] shrink-0">•</span>
                    {pt}
                  </li>
                ))}
              </ul>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
