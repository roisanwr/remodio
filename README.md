# AI Video Engine

Programmatic video production engine built with **Remotion 4 + Tailwind CSS v4 + Zod + TypeScript**, designed to be orchestrated by AI coding agents (Antigravity / Claude Code).

Storyboards are defined as Zod-validated data and rendered as deterministic React compositions — no CSS animations, everything driven by `useCurrentFrame()` + `spring()` / `interpolate()`.

## Stack

| Layer | Tool |
|---|---|
| Renderer | Remotion 4.0.x |
| Styling | Tailwind CSS v4 (`@remotion/tailwind-v4`) |
| Schema / props | Zod 4 (`@remotion/zod-types` editor) |
| Motion | Curated spring presets + safe-area constants |
| TTS (optional) | VoiceStudio homelab endpoint (`scripts/generate-tts.ts`) |

## Structure

```
src/schemas/          Zod schemas for storyboard data (decoupled from visuals)
src/design-system/    Motion presets (MOTION_SPRINGS) + safe areas
src/components/       Reusable motion-graphics components
src/compositions/     Compositions consuming Zod-validated props
src/brands/           Per-brand tokens & audio manifests
public/               Logos, SFX, brand audio
scripts/              QA still renderer + TTS generator
```

## Commands

```bash
npm run dev                                  # Remotion Studio (visual preview + props editor)
npm run typecheck                            # tsc --noEmit
npm run qa:stills -- <CompositionId> 0,30,60 # keyframe PNGs into .qa/ for visual QA
npm run render -- <CompositionId> out/x.mp4  # render MP4
npm run tts:membera                          # generate voiceover audio
```

## Rules

1. Follow `.agents/skills/remotion-best-practices` and `.agents/skills/remotion-visual-qa`.
2. No CSS animations/transitions — drive motion from the frame.
3. Typecheck + QA stills must pass (and be eyeballed) before a full render.

## Env

Copy `.env.example` to `.env` for the optional TTS pipeline. `.env` is gitignored.
