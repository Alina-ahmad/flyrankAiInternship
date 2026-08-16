"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CATEGORY_LABELS,
  CATEGORY_COLOR_VAR,
  CATEGORY_TOKEN_NAME,
  PROJECTS,
  type Category,
} from "@/lib/projects";

const FILTERS: { key: Category | "all"; label: string; color?: string }[] = [
  { key: "all", label: "All" },
  { key: "web", label: CATEGORY_LABELS.web, color: CATEGORY_COLOR_VAR.web },
  { key: "animation", label: CATEGORY_LABELS.animation, color: CATEGORY_COLOR_VAR.animation },
  { key: "motion", label: CATEGORY_LABELS.motion, color: CATEGORY_COLOR_VAR.motion },
  { key: "design", label: CATEGORY_LABELS.design, color: CATEGORY_COLOR_VAR.design },
];

export default function WorkFilter() {
  const [active, setActive] = useState<Category | "all">("all");

  const visible =
    active === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-3 mb-10">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => setActive(f.key)}
            className="font-display text-sm px-4 py-2 rounded-full border-2 border-ink transition-transform focus-visible:outline-2 focus-visible:outline-pink focus-visible:outline-offset-2"
            style={{
              background: active === f.key ? f.color ?? "var(--color-ink)" : "transparent",
              color: active === f.key && !f.color ? "var(--color-canvas)" : "var(--color-ink)",
            }}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        {visible.map((project) => (
          <Link key={project.slug} href={`/work/${project.slug}`} className="sticker p-6 block">
            <span
              className="token-pill mb-3"
              style={{ background: CATEGORY_COLOR_VAR[project.category] }}
            >
              {CATEGORY_TOKEN_NAME[project.category]}
            </span>
            <h2 className="font-display text-xl mb-2">{project.title}</h2>
            <p className="text-muted text-sm">{project.summary}</p>
          </Link>
        ))}
      </div>

      {visible.length === 0 && (
        <p className="text-muted text-sm font-mono">// nothing here yet</p>
      )}
    </div>
  );
}
