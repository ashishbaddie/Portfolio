# Ashish Kumar Pal — Portfolio (Next.js)

Next.js 14 (App Router) · React · TypeScript · Tailwind CSS · GSAP + ScrollTrigger + @gsap/react · Three.js

## Run
```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck && npm run lint && npm run build
```

## Structure
- `src/data/` typed content: `profile.ts`, `skills.ts`, `experience.ts`, `projects.ts` (edit content here)
- `src/components/home/` homepage sections, including the `Sculpture` 3D hero (loaded client-side only)
- `src/components/ui/Reveal.tsx` scroll reveals (respect `prefers-reduced-motion`)
- `src/app/projects/[slug]/` case-study pages: `/projects/chattr`, `/projects/resume-intelligence`
- `public/` portrait, resume PDF, project screenshots

## Deploy (GitHub Pages)
Push to the `main` branch of `ashishbaddie/Portfolio`. The GitHub Actions workflow builds and deploys the static site to:
`https://ashishbaddie.github.io/Portfolio/`

To enable deployment, open the repository's **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. The workflow exports the project under `/Portfolio`, including its project pages and public assets.

## Notes
- The resume PDF in `public/` contains a phone number. Replace the file (same name) to change that.
- Replace screenshots by overwriting the files in `public/projects/` (keep similar sizes).
