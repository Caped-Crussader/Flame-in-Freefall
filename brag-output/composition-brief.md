# Hyperframes Composition Brief: IGNIS · Flame in Freefall

## Objective
Create a short launch-style brag video for **IGNIS · Flame in Freefall**, turning the React/TypeScript web app's Swiss Aerospace Exhibition interface, live 2D `0g` vs. `1g` MOC simulation flow, and citation-verified NASA PSI workbench into an authored 1920×1080 film with Kokoro voiceover (`af_heart`).

## Output
- Composition directory: `/home/vaibhav/Code/ NSAP/brag-output/composition/`
- Rendered video: `/home/vaibhav/Code/ NSAP/brag-output/brag.mp4`
- Format: `landscape` — `1920x1080` at `30fps`
- Duration: `22s` (adjust slot ends cleanly to match exact Kokoro WAV length within the `15–25s` creative law)

## Source Material
- Project root: `/home/vaibhav/Code/ NSAP`
- Primary files read: `web/index.html`, `web/src/styles.css`, `DESIGN.md`, `web/src/pages/Home.tsx`, `web/src/pages/Simulator.tsx`, `web/src/App.tsx`, `web/src/pages/Explorer.tsx`, `web/src/pages/Dashboard.tsx`, `README.md`
- Product name: **IGNIS · Flame in Freefall** (`2026 NASA Space Apps Challenge`)
- Tagline / strongest claim: `ZERO-G FIRE WITHOUT BLIND SPOTS` · `Engineered to refuse before it fabricates`
- Key UI or visual moment to recreate:
  1. **Specimen Plate I** from `Home.tsx` (`1g Earth Buoyant` `25.8% O₂` vs. `0g Orbital Diffusion` `22.5% O₂`, `Sample SIBAL MOC Δ −3.3% O₂` at `56.5 kPa`, continuous `30–110 kPa` curve).
  2. **Corpus KPI Ledger** (`892 Standardized PSI Tests`, `840 Measured Flight & Drop Tests`, `30 NASA & JAXA Campaigns`, `65 / 65 Golden Benchmark Verified`).
  3. **Risk Simulator Live Flow** from `Simulator.tsx` (`Artemis Lunar Habitat (34% O₂, 56.5 kPa)` preset click → `#141518` **2D Pressure × O₂ Flammability Envelope** with dashed `1g NASA-STD-6001` curve and operating reticle → `IGNIS-CERT` Safety Dossier card).
  4. **Grounded Citation Proof** from `App.tsx` (`[BASS-B1]`, `[SOFIE-001]`, `[SAFFIRE-01]` citation chips + `52 modeled partial-g rows quarantined by default`).
- Copy that must appear verbatim:
  - `ZERO-G FIRE WITHOUT BLIND SPOTS`
  - `Sample 1g MOC: 25.8% O₂` and `Sample 0g MOC: 22.5% O₂`
  - `892` / `840` / `30` / `65 / 65`
  - `Artemis Lunar Habitat (34% O₂, 56.5 kPa)`
  - `Engineered to refuse before it fabricates`
  - `IGNIS · FLAME IN FREEFALL`

## Creative Direction
- Tone preset: `polished`
- Creative direction: `Swiss aerospace exhibition film — crisp technical authority, quiet confidence, tactile telemetry`
- Interpretation: Sharp hairline grids (`1.5px` `#141518` rules on `#F2EFE9` bone paper), confident fast-in (`0.35–0.5s` `expo.out` / `power4.out`) arrivals that immediately settle dead still for reading, deliberate cursor interaction on the Risk Simulator, and zero filler or decorative fluff.
- Angle: Earth-bound (`1g`) flammability curves under-predict spacecraft ignition risk when buoyancy disappears; IGNIS puts 892 NASA/JAXA combustion tests, `0g` vs. `1g` MOC simulation, and row-verified provenance in one auditable engineering bench.
- Hook (0–4.2s): Headline + Specimen Plate I `1g` vs. `0g` contrast (`25.8%` vs. `22.5% O₂`).
- Outro / punchline (18.4–22.0s): Citation lock -> clean centered **IGNIS · FLAME IN FREEFALL** exhibition plate held steady through the fade-out.
- Avoid:
  - Generic SaaS language
  - Abstract filler visuals or equalizer bars
  - Continuous floating/pulsing loops on titles or UI cards
  - Invented metrics or handles (use exact NASA test metrics and repo names only)

## Visual Identity
- LOOK: Swiss Aerospace Exhibition Catalog — `#F2EFE9` archival bone paper ground, `#EAE5DC` specimen bay, `#F8F6F1` card surface, `#141518` graphite ink + dark 2D simulator plate, `#484E59` muted slate, `#B52D0E` / `#DC3B19` Signal Vermilion accent, `#1B4D9B` Telemetry Cobalt, `#0F6B46` nominal pass; `Archivo` 800 display (`-0.035em`), `Inter` 400/600 body, `IBM Plex Mono` (`tnum`) labels; 1.5–2px crisp hairline borders, `2px–4px` sharp corners.
- BANNED: Generic neon dark-mode gradients, rounded SaaS blobs, floating/bobbing loops on text, ungrounded metrics.
- Background: `#F2EFE9` (archival bone paper); `#141518` reserved for the 2D `Pressure × O₂` Risk Simulator canvas inside Scene 3.
- Text: `#141518` (body/heading ink), `#484E59` (muted technical metadata), `#F2EFE9` (ink on dark 2D canvas & primary CTA).
- Accent: `#B52D0E` (vermilion text/ink), `#DC3B19` (signal display dot/curve), `#1B4D9B` (telemetry cobalt `1g` reference), `#0F6B46` (nominal pass badge).
- Display font: `Archivo` (`assets/fonts/archivo-latin.woff2` + `@font-face`)
- Body font: `Inter` (`assets/fonts/inter-latin.woff2` + `@font-face`)
- Monospace font: `IBM Plex Mono` (`assets/fonts/ibm-plex-mono-*.woff2` + `@font-face`)
- Visual references from the project: `Home.tsx` Specimen Plate I, `ex-kpi-ledger`, `Simulator.tsx` 2D MOC canvas & `IGNIS-CERT` card, `App.tsx` `[exp_id]` citation chips.

## Storyboard
Use the storyboard in `/home/vaibhav/Code/ NSAP/brag-output/brag-plan.md` as the creative contract (adjusted cleanly if Kokoro `voiceover.wav` length suggests a ±0.5s slot adjustment within `15–25s`).

Scene summary:
1. **Hook & Gravity Specimen Plate (`0.0s–4.2s`)** — `"ZERO-G FIRE WITHOUT BLIND SPOTS"` + Specimen Plate I (`1g 25.8% O₂` vs. `0g 22.5% O₂`, spherical cobalt flame halo modulated subtly by RMS).
2. **Corpus Reveal & MOC Trace (`4.2s–9.8s`)** — Telemetry ledger (`892` / `840` / `30` / `65 / 65`) + animated `30–110 kPa` `0g` vs. `1g` MOC trace (`Δ −3.3% O₂`).
3. **Artemis Risk Simulator Flow (`9.8s–16.4s`)** — Cursor clicks `Artemis Lunar Habitat (34% O₂, 56.5 kPa)` preset → 2D `Pressure × O₂` MOC heatmap & `#4ADE80` dashed `1g STD-6001` boundary + `IGNIS-CERT` dossier card.
4. **Citation Proof & Outro (`16.4s–22.0s`)** — `[BASS-B1]`, `[SOFIE-001]`, `[SAFFIRE-01]` chips + `"Engineered to refuse before it fabricates"` → centered **IGNIS · FLAME IN FREEFALL** exhibition lockup held >= 2s.

## Audio
- Audio role: `sparse professional accents` supporting a ducked clean music bed + Kokoro `af_heart` voiceover.
- Voiceover: `assets/voiceover.wav` (`af_heart`, `data-track-index="3"`, `data-volume="1"`, `data-start="0.2"`).
- Audio arc: Short clean intro breath (`0.2s`), voiceover-led progression (`0.2s–~19.5s`) with music ducked to `0.13`, gentle musical lift + resonant bell lock on final mark (`~18.56s`), clean `1.4s` music fade to zero at `22.0s`.
- Music: `happy-beats-business-moves-vol-12-by-ende-dot-app.mp3` (`data-track-index="10"`, `data-automation` ducking lane `0.26` -> `0.13` under VO -> `0.22` -> `0.0`).
- Music cue guidance: Precomputed preset `/home/vaibhav/Code/ NSAP/.agents/skills/brag/assets/music/cues/happy-beats-business-moves-vol-12-by-ende-dot-app.music-cues.json` (`109.96 BPM`). Strong cues `8.74s` (0.99), `13.11s` (0.98), `18.56s` (0.99); beat-grid slots (`4.91, 6.00, 7.09, ...`) for KPI/citation steps (every other beat to preserve reading holds).
- Audio-reactive treatment: `subtle`; pre-extracted `assets/audio-data.json` (`30fps`, `8 bands`) modulates the 0g orbital flame halo warmth/scale (`±3%`) and outro registration ring subtle breath. Zero waveform/EQ graphics.
- SFX selection guidance: Low/medium HF risk only (`impact/impactSoft_medium_001.ogg`, `interface/click_003.ogg`, `interface/drop_001.ogg`, `interface/bong_001.ogg`, `impact/impactBell_heavy_000.ogg`), volume `0.48–0.65`, placed on one SFX lane (`data-track-index="11"` or sequential non-overlapping lanes).
- Audio files: Copied locally under `/home/vaibhav/Code/ NSAP/brag-output/composition/assets/`.

## Hyperframes Instructions
- Multi-composition root `index.html` (`data-width="1920"`, `data-height="1080"`, `data-duration="22"`, `data-composition-id="main"`) + 4 sub-compositions in `compositions/` (`scene-1.html`, `scene-2.html`, `scene-3.html`, `scene-4.html`) wrapped in `<template>` with `#root`, `gsap.timeline({ paused: true })`, `fromTo()` only, `window.__timelines[id] = tl`.
- Local `@font-face` declarations for `Archivo`, `Inter`, and `IBM Plex Mono` in `index.html` and every scene `<template>` referencing `assets/fonts/...` (no leading `/`).
- Pass `npx hyperframes check --json` cleanly (`0` errors, verified WCAG AA text coverage, no `sweep_static`, no `first_frame_empty`, no `film_silent`).
- Render locally to `/home/vaibhav/Code/ NSAP/brag-output/brag.mp4`, pick strongest settled frame to `brag.jpg`, bake frame 0 poster into `brag.mp4`, and write `share-copy.txt`.
