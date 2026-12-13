# Biophotonics Centre — Seven Website Theme Demonstrations

A frontend-only Next.js 16+ (App Router, TypeScript strict mode, Tailwind CSS v4, Framer Motion, Lucide React) demonstration showcasing **seven distinct institutional website themes** for the **Centre for Biophotonics & Optical Sciences**.

> **Note:** All statistics, researchers, publications, patents, projects, and announcements are **illustrative demonstration content** only. Contact forms perform client-side validation only and do not submit data to any backend server.

## Routes & Themes

- `/` — **Theme Selection Portal** (Client-side favorites in `localStorage`, desktop/mobile preview toggle, side-by-side comparison view)
- `/theme-1` — **Academic Excellence** (`#0B1F3A`, `#B99A54`, Playfair Display + Inter)
- `/theme-2` — **Future of Photonics** (`#020617`, `#22D3EE`, `#818CF8`, Space Grotesk + Inter)
- `/theme-3` — **Biomedical Innovation** (`#064E3B`, `#0D9488`, `#CCFBF1`, Manrope + DM Sans)
- `/theme-4` — **Minimal Research** (`#171717`, `#FFFFFF`, `#2563EB`, Inter)
- `/theme-5` — **Optical Innovation** (`#312E81`, `#7C3AED`, `#A78BFA`, Plus Jakarta Sans)
- `/theme-6` — **Institutional Heritage** (`#7F1D1D`, `#B45309`, `#FFFBEB`, Merriweather + Inter)
- `/theme-7` — **Immersive Science** (`#111827`, `#0369A1`, `#38BDF8`, Manrope)

Each theme includes 21 complete routes (`/about`, `/research`, `/research/[slug]`, `/projects`, `/projects/[slug]`, `/publications`, `/patents`, `/technologies`, `/laboratories`, `/team`, `/team/[slug]`, `/collaborations`, `/events`, `/events/[slug]`, `/news`, `/news/[slug]`, `/gallery`, `/careers`, `/documents`, `/contact`).

## Local Development & Static Export

```bash
npm install
npm run dev      # Start local dev server at http://localhost:3000
npm run lint     # Run ESLint
npx tsc --noEmit # Run strict TypeScript check
npm run build    # Generates static export in ./out
```

## Deploying to Vercel

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project in Vercel.
3. Keep default Next.js build settings (`npm run build`); `next.config.ts` is configured with `output: "export"` and `images: { unoptimized: true }`.

## Extracting the Finalized Theme for Production (MongoDB + CMS)

Once the client selects a theme (e.g., `theme-1`):
1. Copy `src/components/theme-X/ThemeXShell.tsx`, `src/components/theme-X/ThemeXHome.tsx`, and `THEME_TOKENS["theme-X"]` from `src/config/theme-styles.ts` into your production Next.js repository.
2. Replace imports from `@/data/*` with server-side service/repository calls backed by MongoDB/Mongoose collections (`research_areas`, `research_projects`, `publications`, `patents`, `technologies`, `team_members`, `laboratories`, `events`, `news`, `collaborators`, `documents`, `gallery_items`).
3. Remove `PreviewToolbar` and `ThemeShellFrame` viewport wrapper in production.
