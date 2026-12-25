# Ayush Kumar — Portfolio

A single-page portfolio built with React, TypeScript, Vite, Tailwind CSS, GSAP, Framer Motion and React Three Fiber.

## Run locally

Requires Node.js 22+.

```bash
npm install
```

```bash
npm run dev
```

Production build and preview:

```bash
npm run build
```

```bash
npm run preview
```

## Deploy to Vercel

1. In Vercel choose **Add New → Project** and import this repository.
2. The framework is detected as **Vite** (`vercel.json` sets the build command, `dist` output and headers). Deploy.
3. Canonical and social-preview URLs use your Vercel production domain automatically. With a custom domain, set the environment variable `VITE_SITE_URL` (for example `https://ayushkumar.dev`) and redeploy.

Vercel builds the repository's default branch for production, so merge this work there first.

## Edit the content

All text lives in `src/data/`; components do not need to change.

| File | Contents |
|---|---|
| `site.ts` | Name, links, email, résumé path |
| `projects.ts` | Project case studies |
| `skills.ts` | Skill groups |
| `experience.ts` | Timeline entries |
| `achievements.ts` | Numeric highlights |
| `repos.ts` | Hand-picked GitHub repositories |

## To fill in

- [ ] **Email:** `email` in `src/data/site.ts` is empty. Adding it enables the email button and copy action.
- [ ] **Résumé:** `public/resume.pdf` is a one-page summary generated from the facts on this site. Replace it with your own (same name).
- [ ] **Experience:** role titles and `details` for Inditronix AI Labs and Shiksha Coaching Classes.
- [ ] **QuiZee and OmniMind repositories:** they are private, so the site says so instead of linking to a 404. After making one public, set `repo.isPublic: true` in `projects.ts`.
- [ ] **Availability line:** the hero says "Open to opportunities" (`src/components/Hero.tsx`). Change it if that is not right.

## Accuracy notes

Claims were checked against the repositories (December 2026).

- QuiZee's live link is `quizee-family.vercel.app` (the address in its README). The originally supplied `crazyexam.netlify.app` serves a different "CS1201 EXAM" login page.
- QuiZee no longer uses WebSockets (removed according to its changelog), so they are not listed for it.
- The 18 s → 0.5 s figure is QuiZee's *My Progress* page in a local benchmark of 2,000 students × 10 tests.
- OmniMind AI is at the design stage and is presented as such.
- Context compression's 80–90% is a target; the bundled demo measures about 66% by estimated tokens.
- The deepfake work builds on Qiao et al., IEEE TPAMI 2024, and is credited.
- Node.js is not listed under skills: no Node server was found in the repositories checked.

## How it behaves

- The 3D hero is a separate chunk, loaded only on wider screens with working WebGL and enough hardware. Elsewhere an SVG network is shown.
- `prefers-reduced-motion` disables the loader, 3D, scroll animation and looping effects.
- GitHub data comes from public, token-free endpoints (`api.github.com` and `github-contributions-api.jogruber.de`), is fetched only near that section and cached for an hour. If it fails, the curated repository list and profile link remain.
- Case studies are linkable (`/#project/quizee`).

## Regenerating images and the résumé

`scripts/generate-assets.mjs` writes the social preview, touch icon and résumé PDF. It needs Playwright:

```bash
npm i --no-save playwright && npx playwright install chromium && node scripts/generate-assets.mjs --skip-resume
```

Drop `--skip-resume` to regenerate the PDF too (this overwrites `public/resume.pdf`).
