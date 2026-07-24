import { SectionHeading } from "./SectionHeading.jsx";
import Reveal from "./Reveal.jsx";


const education = [
  {
    school: "Vellore Institute of Technology, Amaravati",
    detail: "Bachelor of Technology in Computer Science",
    grade: "CGPA: 8.55 / 10",
    place: "Amaravati, Andhra Pradesh",
    when: "Sep 2023 — May 2027",
    current: true,
  },
  {
    school: "FIITJEE Junior College",
    detail: "Class XII — Telangana State Board of Intermediate Education (TSBIE)",
    grade: "Grade: 93.3%",
    place: "Hyderabad, Telangana",
    when: "2021 — 2023",
  },
  {
    school: "Sri Chaitanya High School",
    detail: "Class X — AP State Board of Secondary Education (BSEAP)",
    grade: "Grade: 100%",
    place: "Narasaraopet, Andhra Pradesh",
    when: "2020 — 2021",
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-20 border-t border-[var(--color-line)]"
    >
      <SectionHeading eyebrow="TIMELINE" title="Education" center />

      <div className="mt-12 relative max-w-2xl mx-auto">
        <div className="absolute left-[9px] top-2 bottom-2 w-px bg-[var(--color-line)]" />
        <div className="flex flex-col gap-8">
          {education.map((e, i) => (
            <Reveal key={e.school} delay={i * 100} className="relative pl-9">
              <span
                className={`absolute left-0 top-1.5 w-[19px] h-[19px] rounded-full border-4 ${
                  e.current
                    ? "bg-[var(--color-accent)] border-[var(--color-bg)] shadow-[0_0_0_4px_rgba(139,92,246,0.25)]"
                    : "bg-[var(--color-surface)] border-[var(--color-line)]"
                }`}
              />
              <div className="rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] shadow-sm px-5 py-4 hover:border-[var(--color-accent)] transition-colors">
                <span className="mono text-xs font-semibold text-[var(--color-accent)]">
                  {e.when}
                </span>
                <h3 className="text-lg font-bold mt-1">{e.school}</h3>
                <p className="text-sm text-[var(--color-muted)] mt-1">{e.detail}</p>
                <div className="flex items-center justify-between mt-2">
                  <p className="text-xs text-[var(--color-muted)]">{e.place}</p>
                  {e.grade && (
                    <span className="text-xs font-semibold text-[var(--color-accent)]">
                      {e.grade}
                    </span>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
