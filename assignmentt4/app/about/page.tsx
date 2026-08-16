export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <span className="token-pill mb-6 inline-flex" style={{ background: "var(--color-blue)" }}>
        about.tsx
      </span>
      <h1 className="font-display text-3xl sm:text-4xl mb-8">Alina Ahmad</h1>
      <div className="sticker p-8 space-y-4 text-muted text-lg">
        <p>
          Placeholder bio — a few sentences on background, how development and
          animation intersect in the work, and what&apos;s currently being
          learned or explored.
        </p>
        <p className="font-mono text-sm">
          tools: Next.js · React · Tailwind · Blender
        </p>
      </div>
    </div>
  );
}
