# AI Assistance Notes — Assignment 4 (Foundations)

## Prompts used

1. "Scaffold a Next.js App Router project with TypeScript, Tailwind v4, and ESLint for a portfolio site — I'm Alina, and I build both Next.js web projects and 2D animation/motion graphics/graphic design work, so it needs to represent both sides."
2. "Set up a design token system in globals.css (CSS variables + Tailwind v4 @theme) — I want a palette and type system that bridges animation and code, not a generic portfolio look."
3. "Build the root layout with a Nav (needs a mobile menu toggle, so it has to be a Client Component) and a Server Component Footer."
4. "Build the Home page with a hero and a grid linking to the four disciplines: web dev, 2D animation, motion graphics, graphic design."
5. "Build a Work page with a category filter — filtering needs client state, so make just the filter a Client Component and keep the page itself a Server Component."
6. "Add a dynamic /work/[slug] route for individual project pages, with a placeholder project dataset I can swap in real projects later."
7. "Add About and Contact as simple placeholder pages."
8. "Add a /health page that does a real server-side fetch (not a fake status) and renders the result, so it actually proves data fetching works."
9. "Run the production build and fix whatever breaks."

## How AI assisted

Used Claude to scaffold the whole Next.js foundation in one session — project setup, the design
token system, and all six routes. I gave it the discipline breakdown (web dev / animation / motion
/ design) since that's specific to my portfolio, and it structured the routes and nav around that.

## Manual review / corrections

- Confirmed the Nav is the *only* Client Component that needed `"use client"` — Footer, Home,
  About, Contact, and the Work page shell are all Server Components by default, per the brief.
  The Work page itself stays server-rendered; only the filter buttons (`WorkFilter.tsx`) are a
  Client Component, since that's the only place with actual client-side state.
- The first production build failed in the sandbox because it couldn't reach
  fonts.googleapis.com (a sandbox network restriction, not a real bug) — verified the rest of the
  app compiled cleanly by swapping to system fonts temporarily, confirmed all 6 routes built with
  no errors, then restored the real Google Fonts (Fraunces/Inter/JetBrains Mono) for deployment,
  since Vercel has normal internet access and will fetch them fine.
- Checked the /health page actually performs a live fetch (GitHub API) rather than hardcoding a
  "status: ok" — confirmed it rendered real data (star count, last-updated time) during the build.
- Swapped the placeholder project data to something editable in one file (`lib/projects.ts`)
  rather than hardcoded in the page, so it's easy to update with real projects later.
