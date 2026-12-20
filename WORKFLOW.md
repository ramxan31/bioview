# BioView Reels Studio — Quick Workflow

## Specs
- **Format:** Facebook Reels (`1080 × 1920`, `9:16`, `30 fps`, `H.264 MP4` + `AAC`)
- **Length:** `12–22 sec` sweet spot (sample Reel #01 is `15s`)
- **Style:** Wordless 2D vector animation + Foley SFX (no ElevenLabs / no Rhubarb needed)

## Commands
- **Preview in Remotion Studio:**
  ```bash
  npm run dev
  ```
- **Typecheck & Lint:**
  ```bash
  npm run lint
  ```
- **Bundle Check:**
  ```bash
  npm run build
  ```
- **Render Reel #01 (GPU accelerated, outputs to `out/`):**
  ```bash
  npm run render:reel01
  ```

## Safe Zone Check
Open **`BioViewReel-01-SafeZone`** in Remotion Studio to verify no labels or organs sit under Facebook's top header, bottom caption bar, or right button rail. Always render **`BioViewReel-01`** (without `-SafeZone`) for uploading.

## Directory Layout
- `src/types/reel.ts` — Locked FB Reels specs, safe zones & theme colors
- `src/components/characters/` — `KidneyMascot`, `HeartMascot`, `BodyAvatar`
- `src/components/backgrounds/` — `SplitComparisonBg`, `CleanStudioBg`
- `src/components/props/HealthProps.tsx` — `SodaCan`, `WaterGlass`, `MeterBar`, `StatusPill`
- `src/components/engine/` — `TopBanner`, `BioViewWatermark`, `SafeZoneOverlay`
- `src/reels/` — Individual Reels (`reel01_soda_vs_water.tsx`)
- `public/sfx/` — Reusable Foley & cartoon SFX
