import { useState } from "react";
import { SectionHeading } from "./SectionHeading.jsx";
import Reveal from "./Reveal.jsx";
import TiltCard from "./TiltCard.jsx";

const projects = [
  {
    name: "EchoQuery",
    subtitle: "Voice-Driven Enterprise Analytics Engine",
    when: "2026",
    categories: ["AI/ML", "Web Dev"],
    tech: ["React", "Llama 3", "Whisper", "Neon PostgreSQL", "Flask"],
    points: [
      "Built a Flask + Whisper REST API processing live audio for real-time speech-to-text, achieving <1s average transcription latency.",
      "Architected a multi-domain NLP routing engine using Llama 3 to classify intent and translate natural language into zero-shot SQL against a cloud-hosted Neon PostgreSQL database.",
      "Delivered a full-stack analytics pipeline (React UI + secure backend) with sub-second data retrieval and rendering.",
    ],
    live: "https://echoquery.vercel.app/",
    code: "https://github.com/desudeepeshacad-alt/echoquery",
  },
  {
    name: "Deepfake Shield",
    subtitle: "Video Forgery Detection System",
    when: "April 2026",
    categories: ["AI/ML"],
    metric: "AUC 0.75",
    tech: ["TensorFlow", "Keras", "OpenCV", "Dlib", "Scikit-Learn"],
    points: [
      "Architected a spatial-temporal deepfake forensic engine by integrating an Xception CNN with TimeDistributed Bi-LSTM layers, achieving an AUC of 0.75 on validation data.",
      "Built an OpenCV/dlib preprocessing pipeline isolating 15-frame facial sequences per video, eliminating out-of-bounds errors during ingestion.",
      "Optimized training via NumPy memory-mapping to process 400 video arrays under low RAM, with EarlyStopping/ReduceLROnPlateau for automated hyperparameter tuning.",
    ],
    code: "https://github.com/desudeepeshacad-alt/Deepfake_detection",
  },
  {
    name: "Digit Recognition",
    subtitle: "Handwritten Digit Recognition using CNN",
    when: "November 2025",
    categories: ["AI/ML"],
    metric: "F1 ~99%",
    tech: ["Neural Networks", "NumPy", "Matplotlib"],
    points: [
      "Designed a deep CNN in TensorFlow/Keras with Batch Normalization, Dropout, and Adam optimization for stable, automated feature extraction.",
      "Trained on the 70,000-image MNIST dataset with rotation/shift augmentation, reaching near-perfect F1-scores across all 10 digit classes.",
      "Outperformed a baseline Simple CNN (98.87%) and a traditional ANN (96.20%).",
    ],
    code: "https://github.com/desudeepeshacad-alt",
  },
  {
    name: "Market Analysis Engine",
    subtitle: "Algorithmic Market Analysis Engine",
    when: "Live Demo",
    categories: ["AI/ML", "Web Dev", "Cloud/DevOps"],
    metric: "Multi-Agent",
    tech: ["LangGraph", "Flask", "React", "Vite", "Tailwind CSS", "Alpha Vantage API", "Render"],
    points: [
      "Architected a multi-agent stock analysis system using LangGraph's fan-out/fan-in supervisor pattern, orchestrating three parallel specialist agents (technical, fundamental, sentiment) that synthesize into a single Buy/Hold/Sell recommendation via LLM.",
      "Built a full-stack web app with a Flask REST API backend and React + Vite + Tailwind frontend, integrating the Alpha Vantage market data API for real-time price history, technical indicators (SMA, RSI), fundamentals, and news sentiment.",
      "Designed for resilience under third-party API constraints — each data source fails independently without crashing the pipeline — with rate-limit-aware retry logic to handle Alpha Vantage's request quotas efficiently.",
    ],
    live: "https://stock-market-consultant-agent-9ss6.onrender.com",
    code: "https://github.com/desudeepeshacad-alt/stock-market-consultant-agent",
  },
  {
    name: "AWS Cloud Architecture & Foundation Labs",
    subtitle: "AWS Academy",
    when: "October 2025",
    categories: ["Cloud/DevOps"],
    tech: ["EC2", "RDS", "CloudWatch", "CloudFormation", "Lambda", "VPC", "IAM"],
    points: [
      "Architected fault-tolerant compute and database tiers (EC2, RDS) governed by CloudWatch metrics, using Application Load Balancers and Auto Scaling for dynamic traffic distribution.",
      "Automated resource provisioning and enforced deployment compliance using CloudFormation and Service Catalog, integrating AWS Lambda for event-driven, serverless compute.",
      "Secured cloud infrastructure by designing custom VPCs, isolating backend databases in private subnets, and enforcing least-privilege access using IAM.",
    ],
    badge: "https://www.credly.com/badges/fac1a536-4606-4d3b-80d7-a34d2816bd8a",
  },
];

const tabs = ["All", "AI/ML", "Web Dev", "Cloud/DevOps"];

export default function Projects() {
  const [tab, setTab] = useState("All");
  const visible =
    tab === "All" ? projects : projects.filter((p) => p.categories.includes(tab));

  return (
    <section
      id="projects"
      className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-20 border-t border-[var(--color-line)]"
    >
      <SectionHeading eyebrow="OUTPUT" title="My Projects" center />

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

      <div className="mt-10 grid md:grid-cols-2 gap-6">
        {visible.map((p, i) => (
          <Reveal key={p.name} delay={(i % 2) * 120}>
          <TiltCard
            maxTilt={4}
            className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] shadow-sm p-6 md:p-7 h-full hover:shadow-xl hover:shadow-[rgba(139,92,246,0.15)]"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold">{p.name}</h3>
                <p className="text-sm text-[var(--color-muted)] mt-0.5">{p.subtitle}</p>
              </div>
              <div className="flex flex-col items-end gap-1 shrink-0">
                {p.metric && (
                  <span className="mono text-xs px-2.5 py-1 rounded-full bg-[var(--color-surface-2)] text-[var(--color-accent)] font-semibold">
                    {p.metric}
                  </span>
                )}
                <span className="mono text-[11px] text-[var(--color-muted)] whitespace-nowrap">
                  {p.when}
                </span>
              </div>
            </div>

            <ul className="mt-4 flex flex-col gap-2">
              {p.points.map((pt, i2) => (
                <li key={i2} className="flex gap-2.5 text-sm text-[var(--color-muted)] leading-relaxed">
                  <span className="text-[var(--color-accent)] shrink-0">•</span>
                  {pt}
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <span
                  key={t}
                  className="text-xs font-medium px-2.5 py-1 rounded-md bg-[var(--color-surface-2)] text-[var(--color-muted)] border border-[var(--color-line)]"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              {p.code && (
                <a
                  href={p.code}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-semibold px-4 py-2 rounded-full border border-[var(--color-line)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
                >
                  Code
                </a>
              )}
              {p.live && (
                <a
                  href={p.live}
                  target="_blank"
                  rel="noreferrer"
                  className="gradient-btn text-white text-sm font-semibold px-4 py-2 rounded-full hover:opacity-90 hover:scale-105 transition-all"
                >
                  Live Demo
                </a>
              )}
              {p.badge && (
                <a
                  href={p.badge}
                  target="_blank"
                  rel="noreferrer"
                  className="gradient-btn text-white text-sm font-semibold px-4 py-2 rounded-full hover:opacity-90 hover:scale-105 transition-all"
                >
                  View Badge
                </a>
              )}
            </div>
          </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
