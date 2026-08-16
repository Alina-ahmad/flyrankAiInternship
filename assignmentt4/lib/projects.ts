export type Category = "web" | "animation" | "motion" | "design";

export interface Project {
  slug: string;
  title: string;
  category: Category;
  categoryLabel: string;
  summary: string;
}

// Category colors double as syntax-highlight tokens — ties the "intellectual
// coding" personality directly into how work is labeled across the site.
export const CATEGORY_LABELS: Record<Category, string> = {
  web: "Web Development",
  animation: "2D Animation",
  motion: "Motion Graphics",
  design: "Graphic Design",
};

export const CATEGORY_COLOR_VAR: Record<Category, string> = {
  web: "var(--color-blue)",
  animation: "var(--color-pink)",
  motion: "var(--color-yellow)",
  design: "var(--color-mint)",
};

export const CATEGORY_TOKEN_NAME: Record<Category, string> = {
  web: "const",
  animation: "string",
  motion: "function",
  design: "// comment",
};

// Placeholder entries — replace with real projects once content is ready.
export const PROJECTS: Project[] = [
  {
    slug: "shopwithbingus",
    title: "shopwithbingus — Next.js e-commerce",
    category: "web",
    categoryLabel: CATEGORY_LABELS.web,
    summary: "Full-stack storefront with auth, cart, and liked-items persistence.",
  },
  {
    slug: "placeholder-web-2",
    title: "Project title",
    category: "web",
    categoryLabel: CATEGORY_LABELS.web,
    summary: "Short one-line description of this build.",
  },
  {
    slug: "placeholder-animation-1",
    title: "Short title",
    category: "animation",
    categoryLabel: CATEGORY_LABELS.animation,
    summary: "Character or story animation, brief description.",
  },
  {
    slug: "placeholder-motion-1",
    title: "Reel title",
    category: "motion",
    categoryLabel: CATEGORY_LABELS.motion,
    summary: "Kinetic type or transition piece, brief description.",
  },
  {
    slug: "placeholder-design-1",
    title: "Design title",
    category: "design",
    categoryLabel: CATEGORY_LABELS.design,
    summary: "Brand mark or layout piece, brief description.",
  },
];
