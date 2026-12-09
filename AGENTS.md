# AI Video Engine (`D:\projects\video`)

Programmatic video production workspace built with **Remotion 4 + Tailwind CSS v4 + Zod + TypeScript**, designed for orchestration by **Antigravity** and **Claude Code**.

## Explainer pipeline (main workflow)

Video explainer 9:16, 45–90 dtk, narasi TTS Indonesia. Skills, in order, each ending at a user approval:
`video-naskah` → `video-storyboard` → `video-produksi` → `video-review`.
Source of truth is `.claude/skills/`; after editing run `npm run skills:sync` to copy into `.agents/skills/`.

- `npm run check -- <slug>` — validate `videos/<slug>/storyboard.json`
- `npm run voice -- <slug>` — TTS + word timestamps (needs `VOICESTUDIO_API_KEY` in `.env`)
- `npm run render:explainer -- <slug> [--draft]` — render + loudness normalize
- `npm run qa -- <slug>` (or `--galeri` for components) — automated checks + contact sheet

Code lives in `src/explainer/`; one `Explainer` composition reads the storyboard as props.

## Quick Commands
- `npm run dev` — Launch Remotion Studio (visual preview + Zod props editor)
- `npm run typecheck` — TypeScript check (`tsc --noEmit`)
- `npm run qa:stills -- <CompositionId> <frame1,frame2,...>` — Capture keyframe PNGs to `.qa/<CompositionId>/` for visual inspection
- `npm run render -- <CompositionId> out/<filename>.mp4` — Render final MP4 video

- `npm run lint` — ESLint with Remotion rules

## Architecture
- `src/schemas/` — Zod schemas defining storyboard data (decoupled from visual rendering)
- `src/design-system/motion.ts` — Curated spring physics presets (`MOTION_SPRINGS`) and safe-area constants (`SAFE_AREAS`)
- `src/components/` — Reusable motion-graphics UI components
- `src/compositions/` — Remotion compositions consuming Zod-validated storyboard props
- `public/sfx/` — Local sound effects & `sfx-catalog.json`
- `scripts/render-qa-stills.ts` — Automated keyframe still renderer for Visual QA

## Agent Rules
1. Always follow `.agents/skills/remotion-best-practices` (official Remotion skill) and `.agents/skills/remotion-visual-qa/SKILL.md`.
2. Never use CSS animations/transitions; drive all motion from `useCurrentFrame()` via `spring()` or `interpolate()`.
3. Always run `npm run typecheck` and `npm run qa:stills` and visually inspect the rendered PNGs before rendering a full MP4.
