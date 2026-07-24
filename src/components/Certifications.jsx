import { SectionHeading } from "./SectionHeading.jsx";
import Reveal from "./Reveal.jsx";
import TiltCard from "./TiltCard.jsx";

const certs = [
  {
    name: "AWS Academy Cloud Architecture",
    issuer: "AWS Academy · Credly",
    desc: "Graduate badge for cloud architecture training covering solution design and deployment patterns.",
    link: "https://www.credly.com/badges/fac1a536-4606-4d3b-80d7-a34d2816bd8a",
  },
  {
    name: "AWS Academy Cloud Foundations",
    issuer: "AWS Academy · Credly",
    desc: "Learned core cloud concepts and foundational AWS services for cloud computing.",
    link: "https://www.credly.com/earner/earned/badge/4de743e9-e624-4f7d-b48c-70fad83ae3f7",
  },
  {
    name: "Building Agents with Agentic AI",
    issuer: "IBM Career Education Program",
    desc: "Completed and passed IBM's course on building autonomous, agentic AI systems.",
    link: "/certs/ibm-agentic-ai.pdf",
  },
  {
    name: "Python for AI",
    issuer: "Boston Training Academy",
    desc: "Gained hands-on experience in Python for building AI and ML solutions.",
    link: "/certs/python-for-ai.pdf",
  },
  {
    name: "Data Analytics Job Simulation",
    issuer: "Deloitte Australia · Forage",
    desc: "Completed practical tasks in data analysis and forensic technology.",
    link: "/certs/deloitte-data-analytics.pdf",
  },
];

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-20 border-t border-[var(--color-line)]"
    >
      <SectionHeading eyebrow="VERIFIED" title="Certifications" center />

      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {certs.map((c, i) => (
          <Reveal key={c.name} delay={(i % 3) * 100}>
          <TiltCard maxTilt={5} className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] shadow-sm p-6 flex flex-col h-full">
            <div className="w-10 h-10 rounded-lg gradient-btn flex items-center justify-center mb-4">
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
                <path d="M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" fill="none" stroke="white" strokeWidth="1.6" strokeLinejoin="round" />
              </svg>
            </div>
            <h3 className="font-bold leading-snug">{c.name}</h3>
            <p className="text-sm font-semibold text-[var(--color-accent)] mt-1">{c.issuer}</p>
            <p className="text-sm text-[var(--color-muted)] mt-2 flex-1">{c.desc}</p>
            <a
              href={c.link}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center justify-center gap-2 text-sm font-semibold px-4 py-2 rounded-full border border-[var(--color-line)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
            >
              View Certificate
            </a>
          </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
