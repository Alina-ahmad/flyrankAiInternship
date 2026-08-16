import { PROJECTS, CATEGORY_COLOR_VAR, CATEGORY_TOKEN_NAME } from "@/lib/projects";
import { notFound } from "next/navigation";
import Link from "next/link";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) return notFound();

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <Link
        href="/work"
        className="font-display text-sm border-2 border-ink rounded-full px-4 py-2 inline-block hover:bg-yellow"
      >
        ← Back to work
      </Link>
      <span
        className="token-pill mt-8 mb-4 inline-flex"
        style={{ background: CATEGORY_COLOR_VAR[project.category] }}
      >
        {CATEGORY_TOKEN_NAME[project.category]}
      </span>
      <h1 className="font-display text-3xl sm:text-4xl mb-4">{project.title}</h1>
      <p className="text-muted text-lg">{project.summary}</p>
      <div className="sticker mt-10 p-10 text-center text-muted text-sm">
        Case study content, screenshots, and links go here.
      </div>
    </div>
  );
}
