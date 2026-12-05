# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary audience: **2026 NASA Space Apps Challenge judges and technical reviewers** evaluating IGNIS live (desktop and mobile web, often in static demo mode on Render without a local Python process). Secondary audiences: **spacecraft ECLSS / fire-safety engineers** running cabin atmosphere trade studies and **microgravity combustion researchers** auditing NASA PSI / NTRS experiment records.

## Product Purpose

**IGNIS (Flame in Freefall)** transforms fragmented NASA and JAXA microgravity combustion archives into an auditable, interactive fire-safety decision-support platform for ISS, Artemis lunar habitats, and Mars transit spacecraft. Success means a judge or engineer immediately grasps why microgravity combustion behaves counterintuitively (`0g` spherical diffusion flames, lower Minimum Oxygen Concentration limits, `SAME` aerosol smoke shifts, and `NASA-STD-6001` 1g screening blind spots), verifies claims straight to row-level NASA citations (`[exp_id]`), and runs live risk simulations or safety-dossier exports cleanly in seconds.

## Positioning

Unlike generic AI chat wrappers or static charts, every claim in IGNIS is **deterministically provenance-locked**:
- Quantifiable questions compile to read-only schema-whitelisted SQL over 892 SI-standardized records across 30 dataset families (`42` anomalous BASS-II airflow values quarantined, `52` modeled partial-g rows isolated by default).
- Qualitative answers run hybrid dense neural (`BAAI/bge-small-en-v1.5`) + Okapi BM25 Reciprocal Rank Fusion over 31 official NASA PSI Investigation Dossiers & NTRS Technical Reports (`100.0% Recall@10` and `65/65` Golden Benchmark pass rate).
- The flammability simulator pairs an 80-tree ensemble + 7-feature microgravity transport physics engine (`P_O2`, `N2/O2` diluent ratio, Peclet number, `0g` vs. `1g` MOC contours) with `SAME`/`DAFT-2`/`SLICE`/`SAFFIRE` detection-suppression specs and print-ready A4 Mission Certification Dossiers.

## Operating Context

- Served both as a static browser application (`web/dist` with `./demo/*.json` snapshots on Render Static Site) and alongside the FastAPI backend (`/api/v1/*`).
- Client-side static fallback (`web/src/api/staticDemo.ts`) must remain 100% functional across Q&A cache + keyword SQL fallback, 892-row Explorer filtering, 13-material Risk Simulator interpolation + Safety Dossier export, Insights/Physics Lab, and the 65-question Golden Benchmark scorecard.
- Navigation structure and landing narrative are open to full architectural rethinking to maximize clarity, scanability, and first-viewport impact for judges and reviewers.

## Capabilities and Constraints

- **Core functional surfaces to preserve (can be reorganized across navigation):**
  1. **Overview / Mission Narrative** (landing entry point, live corpus telemetry, `1g` vs `0g` physics demonstration, clickable measured experiments).
  2. **Risk Simulator & Safety Dossier Export** (atmosphere presets, `O2%` / `kPa` / `cm/s` + 13 materials, 2D MOC & Airflow contour maps, detection/suppression advisor, 5-NN NASA matches, `.md` and printable A4 PDF/HTML certificate).
  3. **Ask IGNIS & 65-Question Benchmark** (grounded Q&A, clickable `[exp_id]` citation chips, query plan inspector, evidence table + 44-col detail drawer, literature cards, benchmark scorecard).
  4. **Experiment Provenance Explorer** (892 records × 44 SI columns, 30 dataset families, search, modeled-row opt-in toggle, variable summary, 44-column drawer).
  5. **Physics Lab / Insights & Corpus Analytics** (top ranked findings, 4 spacecraft incidents, 30 family rankings, 24 PSI investigation comparator, live PSI CSV tables, dataset guardrails).
- **Technical constraints:** React 19 + TypeScript + Vite (`web/`), hash routing (`#/...`) for static subpath/Render compatibility, responsive desktop & mobile layouts, dark and light theme legibility (`>= 4.5:1` body contrast), and `prefers-reduced-motion` support.

## Brand Commitments

- Name: **IGNIS · Flame in Freefall** (2026 NASA Space Apps Challenge).
- Attribution preserved: Project team per `LICENSE` and commit history (Vaibhav Toraskar, Karan Mahadik, Ved Rankale, Shreyash Sawant, Luke Fernandes, Chahel Panjikar) and official NASA/JAXA data provenance.
- Epistemic rule: Never fabricate metrics; never present modeled partial-g rows as measured physical experiments without disclosure; keep `burning_rate_mms` cross-family caveats explicit.

## Evidence on Hand

- Processed corpus & backend snapshots in `web/public/demo/`: `meta.json` (`892` rows, `30` families, `52` modeled), `experiments.json`, `insights.json` (`24` PSI dossiers, `4` incidents, `5` ranked findings), `simulator.json` (`13` materials × presets + 2D envelopes), `ask_cache.json` (`5` examples + `65` golden questions), `evaluation.json` (`65/65`).
- Unit/integration test suite in `web/tests/` (`6` test files, `39` tests) and contrast checker script `web/scripts/contrast.mjs`.

## Product Principles

1. **Zero-hallucination evidence hierarchy:** Every answer, metric, and risk determination visibly traces back to real NASA/JAXA row IDs, physical units, and explicit uncertainty/quarantine bounds.
2. **Immediate comprehension in the first viewport:** A reviewer arriving for 30 seconds should immediately grasp microgravity fire behavior (`0g` vs `1g`), corpus scale, and jump directly into testing IGNIS.
3. **High-craft operational precision:** Dense scientific instruments (tables, simulators, query plans, dossiers) rely on crisp hierarchy, tactile feedback, tabular numerals, and restraint rather than ornamental chrome.
4. **Offline & static parity:** All visual, interactive, and export flows operate smoothly against both live `/api/v1/*` and static `./demo/*.json` snapshots.
