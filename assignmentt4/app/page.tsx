import Link from "next/link";

const DISCIPLINES = [
  {
    token: "const",
    color: "var(--color-blue)",
    title: "Web Development",
    body: "Full-stack builds with Next.js — e-commerce, dashboards, and tools, from schema to shipped UI.",
    href: "/work",
  },
  {
    token: "string",
    color: "var(--color-pink)",
    title: "2D Animation",
    body: "Frame-by-frame character and story animation for short-form social content.",
    href: "/work",
  },
  {
    token: "function",
    color: "var(--color-yellow)",
    title: "Motion Graphics",
    body: "Kinetic type, transitions, and explainer motion built for Instagram-first pacing.",
    href: "/work",
  },
  {
    token: "// comment",
    color: "var(--color-mint)",
    title: "Graphic Design",
    body: "Brand marks, covers, and layout work that carries between static and moving pieces.",
    href: "/work",
  },
];

export default function Home() {
  return (
    <div className="max-w-5xl mx-auto px-6">
      <section className="py-20 sm:py-28">
        <p className="token-pill mb-6" style={{ background: "var(--color-yellow)" }}>
          console.log(&quot;hi, I&apos;m Alina&quot;)
        </p>
        <h1 className="font-display text-4xl sm:text-6xl leading-[1.1] max-w-3xl">
          I build interfaces, and I animate what happens inside them.
        </h1>
        <p className="text-muted max-w-xl mt-6 text-lg">
          Next.js web development on one side, 2D animation and motion graphics
          on the other. This is where both live.
        </p>
        <Link
          href="/work"
          className="inline-block mt-8 font-display text-sm rounded-full border-2 border-ink px-6 py-3 bg-pink text-canvas hover:-translate-y-0.5 transition-transform"
        >
          See the work →
        </Link>
      </section>

      <section className="pb-20 grid sm:grid-cols-2 gap-8">
        {DISCIPLINES.map((d) => (
          <Link key={d.title} href={d.href} className="sticker p-6 block">
            <span
              className="token-pill mb-4"
              style={{ background: d.color as string }}
            >
              {d.token}
            </span>
            <h2 className="font-display text-2xl mb-2">{d.title}</h2>
            <p className="text-muted text-sm">{d.body}</p>
          </Link>
        ))}
      </section>
    </div>
  );
}
