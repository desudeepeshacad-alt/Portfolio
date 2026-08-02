import { useEffect, useState } from "react";

const links = [
  { href: "#home", id: "home", label: "Home" },
  { href: "#about", id: "about", label: "About" },
  { href: "#education", id: "education", label: "Education" },
  { href: "#experience", id: "experience", label: "Experience" },
  { href: "#skills", id: "skills", label: "Skills" },
  { href: "#projects", id: "projects", label: "Projects" },
  { href: "#certifications", id: "certifications", label: "Certifications" },
  { href: "#contact", id: "contact", label: "Contact" },
];

export default function Nav() {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const pos = window.scrollY + 130;
      for (const l of links) {
        const el = document.getElementById(l.id);
        if (el && pos >= el.offsetTop && pos < el.offsetTop + el.offsetHeight) {
          setActive(l.id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-50 backdrop-blur border-b transition-colors duration-300 ${
        scrolled
          ? "bg-[var(--color-bg)]/80 border-[var(--color-line)]"
          : "bg-transparent border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        <a href="#home" className="font-extrabold text-xl gradient-text">
          DD
        </a>

        <div className="hidden md:flex items-center gap-1 text-sm font-medium">
          {links.slice(1).map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative px-3 py-2 transition-colors group"
            >
              <span
                className={active === l.id ? "text-[var(--color-accent)]" : "text-[var(--color-muted)] group-hover:text-[var(--color-ink)]"}
              >
                {l.label}
              </span>
              <span
                className={`absolute left-3 right-3 -bottom-0.5 h-[2px] rounded-full gradient-btn transition-transform duration-300 origin-left ${
                  active === l.id ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
            </a>
          ))}
        </div>

        <a
          href="/resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="gradient-btn text-white text-sm font-semibold px-4 py-2 rounded-full hover:opacity-90 hover:scale-105 transition-all"
        >
          Resume
        </a>
      </div>
    </nav>
  );
}
