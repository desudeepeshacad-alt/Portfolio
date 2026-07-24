import { SectionHeading } from "./SectionHeading.jsx";
import Reveal from "./Reveal.jsx";

export default function Contact() {
  return (
    <section
      id="contact"
      className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-20 border-t border-[var(--color-line)]"
    >
      <SectionHeading eyebrow="SAY HELLO" title="Get In Touch" center />
      <p className="mt-3 text-center text-[var(--color-muted)] max-w-xl mx-auto">
        Have a project in mind or just want to connect? I'd love to hear from you.
      </p>

      <Reveal>
      <div className="mt-10 max-w-md mx-auto flex flex-col gap-4">
        <ContactRow label="Email" value="desudeepeshacad@gmail.com" href="mailto:desudeepeshacad@gmail.com" />
        <ContactRow label="Phone" value="+91 9121599176" href="tel:+919121599176" />
        <ContactRow label="Location" value="Narasaraopet, Andhra Pradesh" />
        <ContactRow label="GitHub" value="github.com/desudeepeshacad-alt" href="https://github.com/desudeepeshacad-alt" />
        <ContactRow label="LinkedIn" value="linkedin.com/in/deepesh-desu-6ba7b2293" href="https://linkedin.com/in/deepesh-desu-6ba7b2293" />

        <a
          href="mailto:desudeepeshacad@gmail.com"
          className="mt-2 gradient-btn text-white text-center font-semibold px-6 py-3 rounded-full hover:opacity-90 transition-opacity"
        >
          Send Me an Email
        </a>
      </div>
      </Reveal>
    </section>
  );
}

function ContactRow({ label, value, href }) {
  const content = (
    <div className="rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] shadow-sm px-5 py-4 flex items-center justify-between gap-4 hover:border-[var(--color-accent)] hover:-translate-y-0.5 transition-all">
      <span className="mono text-xs tracking-wide text-[var(--color-accent)] uppercase">{label}</span>
      <span className="text-sm font-medium text-[var(--color-ink)] text-right">{value}</span>
    </div>
  );
  return href ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
      {content}
    </a>
  ) : (
    content
  );
}
