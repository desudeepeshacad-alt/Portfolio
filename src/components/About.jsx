import { SectionHeading } from "./SectionHeading.jsx";
import Reveal from "./Reveal.jsx";

export default function About() {
  return (
    <section id="about" className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-20">
      <SectionHeading eyebrow="ABOUT" title="About Me" center />

      <Reveal>
      <div className="mt-8 max-w-3xl mx-auto text-center text-lg text-[var(--color-muted)] leading-relaxed">
        <p>
          I&apos;m a Computer Science student at VIT-AP University who likes
          building systems that separate signal from noise &mdash; whether
          that&apos;s telling real video from a deepfake, turning spoken
          language into live database queries, or scoring anomalies in market
          data. My work spans deep learning (CNNs, LSTMs), full-stack web
          development with React and Flask, and cloud deployment on AWS and
          Render. I enjoy taking a project from a raw dataset all the way to
          a deployed, working product.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-x-10 gap-y-3 text-sm">
          <InfoRow label="Location" value="Amaravati, Andhra Pradesh" />
          <InfoRow label="Email" value="desudeepeshacad@gmail.com" />
          <InfoRow label="Phone" value="+91 9121599176" />
        </div>
      </div>
      </Reveal>
    </section>
  );
}

function InfoRow({ label, value }) {
  return (
    <p>
      <span className="font-semibold text-[var(--color-accent)]">{label}:</span>{" "}
      <span className="text-[var(--color-ink)]">{value}</span>
    </p>
  );
}
