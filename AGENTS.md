# AI Video Engine (`D:\projects\video`)

Programmatic video production workspace built with **Remotion 4 + Tailwind CSS v4 + Zod + TypeScript**, designed for orchestration by **Antigravity** and **Claude Code**.

## Quick Commands
- `npm run dev` — Launch Remotion Studio (visual preview + Zod props editor)
- `npm run typecheck` — TypeScript check (`tsc --noEmit`)
- `npm run qa:stills -- <CompositionId> <frame1,frame2,...>` — Capture keyframe PNGs to `.qa/<CompositionId>/` for visual inspection
- `npm run render -- <CompositionId> out/<filename>.mp4` — Render final MP4 video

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
