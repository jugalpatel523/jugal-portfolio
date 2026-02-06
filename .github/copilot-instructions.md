# Copilot / AI Agent Instructions for jugal-portfolio

This file gives concise, actionable guidance for an AI coding agent to be productive in this repository.

1. Project overview
- Next.js 13+ app-router TypeScript site located under `src/app` (server components by default).
- Styling: Tailwind CSS via `src/app/globals.css` and utility classes in JSX.
- Small, static portfolio site — most content is static JSX/TSX (see `src/app/page.tsx` and `src/app/about/page.tsx`).

2. Key files and patterns (examples)
- App root layout: `src/app/layout.tsx` — sets metadata and imports `Navbar` (global server layout).
- Client components: marked with `"use client"` (example: `src/components/navbar.tsx`). If UI needs hooks or browser APIs, add `"use client"` at top.
- Shared UI: `src/components/container.tsx`, `src/components/ProfileImage.tsx` (uses `next/image` with `fill`).
- Site metadata: `src/lib/site.ts` — single source of truth for name, role, social handles.
- Routing: file-based under `src/app` (e.g., `/about`, `/projects`, `/contact`).

3. Build / dev / lint commands
- Start dev server: `npm run dev` (runs `next dev`).
- Build production: `npm run build` then `npm run start`.
- Lint: `npm run lint` (calls `eslint`).

4. Import / TypeScript conventions
- Path alias: `@/` maps to `src/` (see `tsconfig.json` `paths`). Use `@/components/...` and `@/lib/...` consistently.
- Files are TypeScript/TSX. Keep `strict` typing in mind (tsconfig has `strict: true`).

5. UI and code style notes
- Prefer server components by default; only convert to client when you need state, effects, or browser-only APIs.
- Styling is Tailwind-first — add classes on elements instead of CSS modules.
- Prefer small, focused components (`Container`, `ProfileImage`, `Navbar`). Follow existing prop and export patterns.

6. What to change and how to test locally
- Small UI/content updates: edit the relevant `src/app/*` or `src/components/*` file and reload dev server.
- Adding interactive behavior? Add `"use client"` at component top, ensure no server-only modules are imported.

7. Integration points & assumptions
- No API routes or backend services in this repo — changes are frontend-only static pages and client-side interactions.
- Image assets are in `public/` (e.g., `/profile.png`, `/resume.pdf`).

8. Useful examples to reference
- Homepage: `src/app/page.tsx` — layout and external links to GitHub/LinkedIn.
- About page: `src/app/about/page.tsx` — timeline, skills arrays, and card components showing idiomatic JSX patterns.

9. Non-goals / things to avoid
- Do not introduce server frameworks, new backend endpoints, or large dependency upgrades without explicit direction.

10. If you need more context
- Open `package.json`, `tsconfig.json`, and `src/app/layout.tsx` for bootstrapping details.

If any part of this is unclear or you'd like more examples (tests, CI, or component guidelines), tell me which area to expand.
