---
name: remotion-visual-qa
description: Project-specific workflow for building, styling, and visually verifying Remotion compositions in D:\projects\video. Use before creating or editing compositions or rendering final videos.
---

# Remotion Video Engine & Visual QA Workflow

## Core Architecture Rules
1. **Frame-Driven Motion Only:** Never use CSS transitions, CSS `@keyframes`, or Tailwind `animate-*` classes. Always compute motion from `useCurrentFrame()` with `spring()` or `interpolate()`.
2. **Use Shared Motion Presets:** Import spring physics and safe-area insets from `src/design-system/motion.ts` (`MOTION_SPRINGS`, `SAFE_AREAS`, `TRANSITION_FRAMES`).
3. **Data-Driven Props:** Define every composition's inputs using a Zod schema (`src/schemas/`) and attach it to `<Composition schema={...} />` in `src/Root.tsx` so it can be edited visually in Remotion Studio and generated cleanly as JSON.
4. **Dynamic Duration:** Use `calculateMetadata` so total video duration automatically adapts to scene count, audio length, and transition overlaps.
5. **Safe Areas:** Respect `SAFE_AREAS.vertical` (9:16) and `SAFE_AREAS.landscape` (16:9) so text never collides with TikTok/Reels/Shorts/YouTube UI overlays.

## Mandatory Visual QA Loop (Before Full Render)
Before running a full MP4 render (`npm run render`):
1. Run `npm run typecheck` to ensure zero TypeScript errors.
2. Render representative keyframe stills using:
   ```bash
   npm run qa:stills -- <CompositionId> <frame1>,<frame2>,<frame3>
   ```
   Choose frames at the peak settled state of each scene (after intro springs settle, before outro transition).
3. Inspect each generated PNG in `.qa/<CompositionId>/` visually:
   - Check for text overflow, clipping, or awkward line wraps.
   - Check contrast, hierarchy, and safe-area margins.
   - Check alignment and visual balance.
4. Fix any visual defects in code and re-verify before rendering the final MP4 to `out/`.
