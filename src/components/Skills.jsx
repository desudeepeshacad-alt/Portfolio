import { useState } from "react";
import { SectionHeading } from "./SectionHeading.jsx";
import Reveal from "./Reveal.jsx";

const categories = {
  Languages: ["Python", "SQL", "Java", "JavaScript", "HTML", "CSS"],
  "Data Science & ML": [
    "Pandas",
    "NumPy",
    "Scikit-Learn",
    "TensorFlow/Keras",
    "Statistical Analysis",
    "Feature Engineering",
  ],
  "Business Tools": ["Microsoft Excel", "MS Office"],
  "Cloud & Deployment": ["AWS", "Flask (REST APIs)", "Render", "Vercel", "GitHub", "VS Code"],
};

const tabs = ["View All", ...Object.keys(categories)];

export default function Skills() {
  const [tab, setTab] = useState("View All");

  const visible =
    tab === "View All"
      ? Object.entries(categories)
      : [[tab, categories[tab]]];

  return (
    <section
      id="skills"
      className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-20 border-t border-[var(--color-line)]"
    >
      <SectionHeading eyebrow="STACK" title="Technical Skills" center />
      <p className="mt-3 text-center text-[var(--color-muted)]">
        My expertise across languages and tools
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`text-sm font-semibold px-4 py-2 rounded-full border transition-colors ${
              tab === t
                ? "gradient-btn text-white border-transparent"
                : "border-[var(--color-line)] text-[var(--color-muted)] hover:text-[var(--color-ink)]"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <Reveal delay={100}>
      <div className="mt-8 rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] shadow-sm p-6 md:p-8 max-w-3xl mx-auto">
        <div className="flex flex-col gap-6">
          {visible.map(([label, items]) => (
            <div key={label}>
              {tab === "View All" && (
                <h3 className="mono text-xs tracking-[0.15em] text-[var(--color-accent)] mb-3">
                  {label.toUpperCase()}
                </h3>
              )}
              <div className="flex flex-wrap justify-center gap-3">
                {items.map((item) => (
                  <span
                    key={item}
                    className="text-sm font-medium px-4 py-2 rounded-lg bg-[var(--color-surface-2)] border border-[var(--color-line)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] hover:-translate-y-0.5 transition-all"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      </Reveal>
    </section>
  );
}
