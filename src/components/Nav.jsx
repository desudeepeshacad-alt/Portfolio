const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  return (
    <nav className="sticky top-0 z-50 bg-white/85 backdrop-blur border-b border-[var(--color-line)]">
      <div className="max-w-6xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        <a href="#home" className="font-extrabold text-xl gradient-text">
          DD
        </a>

        <div className="hidden md:flex items-center gap-7 text-sm font-medium text-[var(--color-ink)]">
          {links.slice(1).map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="hover:text-[var(--color-accent)] transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>

        <a
          href="/resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="gradient-btn text-white text-sm font-semibold px-4 py-2 rounded-full hover:opacity-90 transition-opacity"
        >
          Resume
        </a>
      </div>
    </nav>
  );
}
