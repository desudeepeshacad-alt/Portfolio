import Reveal from "./Reveal.jsx";

const stats = [
  { label: "Education", value: "B.Tech CSE" },
  { label: "University", value: "VIT-AP" },
  { label: "CGPA", value: "8.55 / 10" },
  { label: "Graduation", value: "Present" },
  { label: "Specialization", value: "Core" },
  { label: "Focus", value: "Full-Stack + ML" },
];

export default function Hero() {
  return (
    <header id="home" className="dot-veil border-b border-[var(--color-line)] relative">
      <div className="max-w-6xl mx-auto px-6 md:px-10 pt-28 pb-16 md:pt-36">
        <div className="grid md:grid-cols-[1.2fr_0.8fr] gap-12 items-center">
          <div className="fade-up">
            <p className="mono text-sm font-semibold text-[var(--color-accent)] mb-4">
              Hi, I&apos;m
            </p>
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.05]">
              Deepesh <span className="gradient-text">Desu</span>
            </h1>
            <p className="mt-5 text-xl text-[var(--color-muted)] max-w-lg">
              B.Tech CS student building AI-powered products &mdash; from
              deepfake forensics and voice-driven analytics to algorithmic
              trading engines.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="gradient-btn text-white font-semibold px-6 py-3 rounded-full hover:opacity-90 transition-opacity"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="border border-[var(--color-line)] font-semibold px-6 py-3 rounded-full hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
              >
                Contact Me
              </a>
            </div>

            <div className="mt-7 flex items-center gap-4">
              <SocialIcon href="https://github.com/desudeepeshacad-alt" label="GitHub">
                <path d="M12 .5C5.73.5.98 5.24.98 11.52c0 5.02 3.26 9.28 7.78 10.78.57.1.78-.25.78-.55 0-.27-.01-1.16-.02-2.1-3.17.69-3.83-1.34-3.83-1.34-.52-1.32-1.26-1.67-1.26-1.67-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.73 2.65 1.23 3.3.94.1-.73.4-1.23.72-1.51-2.53-.29-5.2-1.27-5.2-5.63 0-1.24.44-2.26 1.17-3.06-.12-.29-.51-1.45.11-3.02 0 0 .96-.31 3.14 1.17a10.9 10.9 0 0 1 5.72 0c2.17-1.48 3.13-1.17 3.13-1.17.62 1.57.23 2.73.11 3.02.73.8 1.17 1.82 1.17 3.06 0 4.37-2.68 5.34-5.22 5.62.41.36.78 1.07.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .3.2.66.79.55A11.02 11.02 0 0 0 23.02 11.5C23.02 5.24 18.27.5 12 .5z" />
              </SocialIcon>
              <SocialIcon href="https://linkedin.com/in/deepesh-desu-6ba7b2293" label="LinkedIn">
                <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
              </SocialIcon>
              <SocialIcon href="mailto:desudeepeshacad@gmail.com" label="Email">
                <path d="M2 5.5A2.5 2.5 0 0 1 4.5 3h15A2.5 2.5 0 0 1 22 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 18.5v-13zm2.2.5 7.8 6.2 7.8-6.2H4.2zM20 7.2l-7.4 5.9a1 1 0 0 1-1.2 0L4 7.2v11.3c0 .3.2.5.5.5h15c.3 0 .5-.2.5-.5V7.2z" />
              </SocialIcon>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 rounded-full border border-[var(--color-line)] flex items-center justify-center hover:border-[var(--color-accent)] transition-colors"
                aria-label="Download resume"
                title="Download resume"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[var(--color-ink)]">
                  <path d="M12 3a1 1 0 0 1 1 1v9.59l3.3-3.3a1 1 0 1 1 1.4 1.42l-5 5a1 1 0 0 1-1.4 0l-5-5a1 1 0 1 1 1.4-1.42l3.3 3.3V4a1 1 0 0 1 1-1zM4 19a1 1 0 0 1 1-1h14a1 1 0 1 1 0 2H5a1 1 0 0 1-1-1z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="flex justify-center md:justify-end fade-up" style={{ animationDelay: "0.15s" }}>
            <div className="relative float-slow">
              <div className="w-56 h-56 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-[var(--color-bg)] shadow-[0_20px_50px_-15px_rgba(109,40,217,0.35)] bg-[var(--color-surface)]">
                <img
                  src="/deepesh.jpg"
                  alt="Deepesh Desu"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <Reveal delay={100}>
        <div className="mt-16 rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] shadow-sm p-6 md:p-8">
          <h2 className="text-lg font-bold mb-5">
            Quick <span className="gradient-text">Overview</span>
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-xl bg-[var(--color-surface-2)] px-4 py-4 text-center hover:bg-[var(--color-line)] transition-colors"
              >
                <p className="mono text-[11px] tracking-wide text-[var(--color-accent)] uppercase mb-1">
                  {s.label}
                </p>
                <p className="font-bold">{s.value}</p>
              </div>
            ))}
          </div>
        </div>
        </Reveal>
      </div>
    </header>
  );
}

function SocialIcon({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      title={label}
      className="w-11 h-11 rounded-full border border-[var(--color-line)] flex items-center justify-center hover:border-[var(--color-accent)] transition-colors"
    >
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[var(--color-ink)]">
        {children}
      </svg>
    </a>
  );
}
