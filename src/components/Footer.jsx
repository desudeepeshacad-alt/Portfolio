export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-line)] bg-[var(--color-surface)]">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="font-extrabold gradient-text text-lg">Deepesh Desu</p>
          <p className="text-sm text-[var(--color-muted)]">B.Tech Computer Science Student</p>
        </div>
        <div className="flex items-center gap-4">
          <a href="https://github.com/desudeepeshacad-alt" target="_blank" rel="noreferrer" className="text-sm text-[var(--color-muted)] hover:text-[var(--color-accent)] transition-colors">GitHub</a>
          <a href="https://linkedin.com/in/deepesh-desu-6ba7b2293" target="_blank" rel="noreferrer" className="text-sm text-[var(--color-muted)] hover:text-[var(--color-accent)] transition-colors">LinkedIn</a>
          <a href="mailto:desudeepeshacad@gmail.com" className="text-sm text-[var(--color-muted)] hover:text-[var(--color-accent)] transition-colors">Email</a>
        </div>
        <p className="mono text-xs text-[var(--color-muted)]">© {new Date().getFullYear()} Deepesh Desu</p>
      </div>
    </footer>
  );
}
