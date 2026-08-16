export default function Footer() {
  return (
    <footer className="border-t-2 border-ink">
      <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <p className="font-mono text-xs text-muted">
          &copy; {new Date().getFullYear()} Alina Ahmad
        </p>
        <div className="flex gap-2" aria-hidden="true">
          <span className="w-3 h-3 rounded-full bg-blue border border-ink"></span>
          <span className="w-3 h-3 rounded-full bg-pink border border-ink"></span>
          <span className="w-3 h-3 rounded-full bg-yellow border border-ink"></span>
          <span className="w-3 h-3 rounded-full bg-mint border border-ink"></span>
        </div>
      </div>
    </footer>
  );
}
