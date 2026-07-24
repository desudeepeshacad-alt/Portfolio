export function SectionHeading({ eyebrow, title, center = false }) {
  return (
    <div className={center ? "text-center" : ""}>
      <p className="mono text-xs tracking-[0.2em] text-[var(--color-accent)] font-semibold mb-2">
        {eyebrow}
      </p>
      <h2 className="text-3xl md:text-4xl font-extrabold">
        {title.split(" ").map((word, i) =>
          i === title.split(" ").length - 1 ? (
            <span key={i} className="gradient-text">
              {word}
            </span>
          ) : (
            <span key={i}>{word} </span>
          )
        )}
      </h2>
    </div>
  );
}
