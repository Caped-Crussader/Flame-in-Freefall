# Brag Plan: IGNIS · Flame in Freefall

## What is this app?
An aerospace fire-safety decision bench unifying 892 NASA/JAXA microgravity combustion experiments (`30` campaigns, `31` PSI/NTRS dossiers, `44` SI columns) into a grounded SQL + BGE/BM25 RAG analyst and a coupled 7-feature flammability simulator with exportable safety certification dossiers.

## The angle
Spacecraft cabin air cannot be certified using Earth-bound (`1g`) flammability tests—when buoyancy vanishes, flames go spherical and ignite at lower oxygen thresholds. IGNIS puts all 892 physical NASA/JAXA tests, the 2D `0g` vs. `1g` Minimum Oxygen Concentration (MOC) envelope, and row-verified `[exp_id]` provenance in one audit bench engineered to refuse before it fabricates.

## Hook (first 2-3 seconds)
Swiss Aerospace Exhibition Plate I (`#F2EFE9` bone paper, `#141518` hairline rules, `#DC3B19` vermilion): `"ZERO-G FIRE WITHOUT BLIND SPOTS"` snaps crisp as `1g Earth Buoyant` (`25.8% O₂`) stands beside `0g Orbital Diffusion` (`22.5% O₂`) with a spherical flame orb—while narration opens: *"In zero gravity, fire breaks Earth's rules."*

## Key moments (the middle)
- **Specimen Plate I & Corpus Scale (`4.2s–9.8s`):** The `0g` vs. `1g` MOC trace (`Sample SIBAL MOC Δ −3.3% O₂` at `56.5 kPa`) draws smoothly beside the telemetry ledger ticking to `892` standardized tests, `840` measured flight & drop runs, `30` NASA/JAXA campaigns, and `65 / 65` benchmark pass rate.
- **Risk Simulator Live Flow (`9.8s–16.4s`):** Cursor clicks the `Artemis Lunar Habitat (34% O₂, 56.5 kPa)` preset; the 2D `Pressure × O₂` contour plate (`#141518` canvas + `#4ADE80` dashed `1g STD-6001` boundary + operating reticle) computes risk and pairs with an `IGNIS-CERT` Safety Dossier card.
- **Grounded Provenance (`16.4s–18.8s`):** Clickable citation chips (`[BASS-B1]`, `[SOFIE-001]`, `[SAFFIRE-01]`) lock beside the epistemic rule: *"52 modeled partial-g rows quarantined by default. Zero silent coercion."*

## Outro / punchline
Clean lockup on archival bone paper: registration dot pulsing softly with music RMS, bold `Archivo` display mark **IGNIS · FLAME IN FREEFALL**, subtitle `892 NASA/JAXA Microgravity Tests · Zero Hallucination`, held static for 2+ seconds as the music bed fades cleanly.

## User flow worth showing
`Select Artemis Lunar Habitat (34% O₂, 56.5 kPa)` → `inspect the 0g vs 1g MOC shift on the 2D flammability contour` → `verify [exp_id] citations & export an auditable IGNIS safety dossier.`

## Tone
- Preset: `polished`
- Creative direction: `Swiss aerospace exhibition film — crisp technical authority, quiet confidence, tactile telemetry`
- Interpretation: Measured, high-contrast typography on archival bone paper (`#F2EFE9`) with snappy `expo.out` entrances (`0.35–0.55s`), dead-still landed holds so numbers and UI remain effortlessly readable, restrained low-risk SFX, and ducked music supporting the narration.

## Format: landscape — 1920x1080 (30fps)
## Duration: 22s (will align scene slots to final Kokoro WAV duration within 15–25s)

## Visual identity (from the project)
- Background: `#F2EFE9` (archival bone paper), `#EAE5DC` (specimen bay), `#F8F6F1` (elevated card), `#141518` (2D simulator canvas plate)
- Accent: `#B52D0E` (vermilion ink), `#DC3B19` (signal vermilion display), `#1B4D9B` (telemetry cobalt), `#0F6B46` (nominal pass), `#9A4204` (warning amber)
- Text: `#141518` (graphite ink), `#484E59` (slate mute)
- Display font: `Archivo` (`800` weight, `-0.035em` tracking, local `.woff2` in `assets/fonts/`)
- Body font: `Inter` (`400`/`600`, local `.woff2`)
- Monospace / telemetry font: `IBM Plex Mono` (`400`/`500`/`600`, tabular-nums, local `.woff2`)
- Strongest visual element: Specimen Plate I (`1g` vs. `0g` combustion shift + continuous MOC envelope trace) paired with the Risk Simulator 2D `Pressure × O₂` contour plate and `IGNIS-CERT` safety dossier.

## Share copy (draft)
Built IGNIS (Flame in Freefall) for the 2026 NASA Space Apps Challenge: 892 NASA/JAXA microgravity combustion experiments, 7-feature 0g vs. 1g MOC simulation, and row-verified safety dossiers with zero hallucination.

## Audio direction
- Role: `sparse professional accents` over a steady, clean music bed ducked under Kokoro narration
- Music: `happy-beats-business-moves-vol-12-by-ende-dot-app.mp3` (`109.96 BPM`, steady and clean — best for `polished`)
- Music treatment: Starts at `0.0s`, full level (`0.26`) briefly before VO onset, smoothly ducks to `0.13` under Kokoro voiceover (`0.2s–19.2s`), rises gently to `0.24` after VO finishes, and fades smoothly (`1.4s` fade-out) under the final mark.
- Music cue guidance: Precomputed preset read (`assets/music/cues/happy-beats-business-moves-vol-12-by-ende-dot-app.music-cues.md`, `109.96 BPM`). Target strong cues `8.74s` (0.99), `13.11s` (0.98), and `18.56s` (0.99) for major scene/dossier arrivals, and align sequential telemetry ticks to nearby beat-grid intervals (`4.39, 4.91, 5.34, 6.00` — every other beat so every KPI holds comfortably for reading).
- Audio-reactive treatment: `subtle`; use music RMS and low-frequency bands from `audio-data.json` to modulate the 0g spherical flame halo opacity/scale (`±3%`) and end-card registration ring warmth. No waveform or equalizer bars.
- SFX posture: `sparse`, motion-matched, low/medium HF-risk picks (`impact/impactSoft_medium_001.ogg`, `interface/click_003.ogg`, `interface/drop_001.ogg`, `interface/bong_001.ogg`, `impact/impactBell_heavy_000.ogg`).
- Audio-coupled moments:
  - Scene 1 arrival (`0.2s`) — subtle soft impact as Specimen Plate I locks into view.
  - Scene 2 KPI ledger (`4.39s–6.56s`) — soft drop on first/last KPI card confirmation aligned to beat grid.
  - Scene 3 simulator preset click (`~10.9s`) — crisp interface click when cursor triggers `Artemis Lunar Habitat`, followed by soft dossier confirmation.
  - Scene 4 final lockup (`~18.56s`) — muted resonant bell/bong under final brand card.
- Restraint rule: Never mask the narration; keep music ducked (`0.12–0.15`) throughout speech, keep SFX at moderate volume (`0.50–0.65`) and strictly aligned to visual actions.

## Voiceover script
- Voice: Kokoro `af_heart` (`--speed 1.0`, local via `hyperframes tts`)
- Full script (~47 words, target ~17–19s inside 22s runtime):
  - **Beat 1 (Hook, 0.2s–3.8s):** "In zero gravity, fire breaks Earth's rules."
  - **Beat 2 (Reveal, 4.0s–9.5s):** "Flames go spherical and ignite in leaner air. IGNIS unifies eight hundred ninety-two NASA tests."
  - **Beat 3 (User Flow, 9.7s–16.0s):** "Simulate Artemis lunar habitats, trace the zero-g ignition boundary, and export a safety dossier."
  - **Beat 4 (Trust & Outro, 16.3s–19.8s):** "Every metric locks to an experiment ID. IGNIS, Flame in Freefall."

## Storyboard

### Scene 1 — Hook & Gravity Specimen Plate — 4.2s (0.0s → 4.2s)
Archival bone paper `#F2EFE9` grid draws crisp structural borders (`#141518` 1.5px rules). `"ZERO-G FIRE"` / `"WITHOUT BLIND SPOTS"` reveals cleanly in `Archivo` 800 display type with `"BLIND SPOTS"` italicized in Signal Vermilion `#B52D0E`, then holds dead still. On the right, **Specimen Plate I** reveals `1g Earth Buoyant` (`25.8% O₂`) alongside `0g Orbital Diffusion` (`22.5% O₂`) with a soft cobalt spherical diffusion halo that breathes subtly with audio RMS.
Sequential/interaction: `yes — Specimen 1g then 0g arrive with a 0.25s stagger, holding steady for comparison`
Audio intent: `focused editorial gravity; sets up why 1g rules fail in orbit`
Audio-coupled idea: `subtle reveal thud at 0.2s + 0g orb RMS glow breathing`
Music: `happy-beats-business-moves-vol-12-by-ende-dot-app.mp3` (ducked under VO at 0.2s)
Transition mood: `clean whip slide` → Scene 2

### Scene 2 — Corpus Reveal & MOC Trace — 5.6s (4.2s → 9.8s)
Whips into the **892-Test Evidence Engine** view (`Home.tsx` KPI ledger + Specimen MOC trace). Four architectural telemetry cells (`892 Standardized PSI Tests`, `840 Measured Flight & Drop Tests`, `30 NASA & JAXA Campaigns`, `65 / 65 Golden Benchmark Verified`) enter sequentially across every other beat (`~4.91s, 6.00s, 7.09s` so each holds >= 1.2s readable), while the continuous `0g` vs. `1g` MOC curve (`SIBAL TEST BASELINE · 56.5 KPA · Δ −3.3% O₂`) traces smoothly across the graph panel, peaking on the `8.74s` strong cue.
Sequential/interaction: `yes — 4 telemetry ledger cells enter in sequence while the 0g/1g MOC polyline draws left-to-right`
Audio intent: `measured momentum as real NASA corpus scale snaps into focus`
Audio-coupled idea: `beat-grid telemetry settle + soft drop on 8.74s strong cue`
Transition mood: `object morph / crisp slide` → Scene 3

### Scene 3 — Risk Simulator User Flow — 6.6s (9.8s → 16.4s)
Recreates [Simulator.tsx](file:///home/vaibhav/Code/%20NSAP/web/src/pages/Simulator.tsx) live: preset strip (`ISS Standard`, `Artemis Lunar Habitat`, `Lunar Interim`, `EVA Spacesuit`) appears at top; an editorial cursor glides to `Artemis Lunar Habitat (34% O₂, 56.5 kPa)` and clicks it cleanly at `~10.93s`. The dark `#141518` **2D Pressure × O₂ Flammability Envelope** updates live with the `#4ADE80` dashed `1g NASA-STD-6001` boundary, `0g` operating reticle (`34.0% O₂ · 56.5 kPa · 10.0 cm/s`), and an **IGNIS-CERT Mission Safety Dossier** card (`CONDITIONALLY SAFE / ELEVATED RISK`, 90% prediction interval, SVG boundary badge) slides into view around the `13.11s` strong cue.
Sequential/interaction: `yes — cursor clicks Artemis Lunar Habitat preset -> dial meters update -> 2D MOC canvas & IGNIS-CERT card resolve`
Audio intent: `tactile instrument response; user action triggers live simulation payoff`
Audio-coupled idea: `interface click on preset press + card slide/confirm chime on dossier arrival`
Transition mood: `blur swap on bone ground` → Scene 4

### Scene 4 — Citation Proof & Exhibition Outro — 5.6s (16.4s → 22.0s)
Transitions onto the **Ask IGNIS** citation proof (`[BASS-B1]`, `[SOFIE-001]`, `[SAFFIRE-01]` badges locking beside `"52 modeled partial-g rows quarantined by default"` and `"Engineered to refuse before it fabricates"`), resolving cleanly around `18.56s` strong cue into the centered final exhibition lockup: vermilion registration dot + **IGNIS** / `FLAME IN FREEFALL` (`2026 NASA Space Apps Challenge · 892 NASA/JAXA Experiments`), held cleanly for >2.5s as music recovers slightly then fades smoothly to silence.
Sequential/interaction: `yes — 3 NASA citation chips lock onto row badges before collapsing into the clean final mark`
Audio intent: `epistemic certainty settling into quiet confidence`
Audio-coupled idea: `soft resonant bell at 18.56s lockup; RMS glow on registration halo; clean music fade`
Transition mood: `hold to end`

**Music mood for this video:** `polished` (`happy-beats-business-moves-vol-12-by-ende-dot-app.mp3`, 109.96 BPM)
**Audio summary:** Kokoro `af_heart` narration drives the four-beat pacing over a cleanly ducked steady pulse (`0.13`), punctuated by crisp low-HF-risk UI/confirmation cues and a soft resonant bell on the final exhibition lockup.
