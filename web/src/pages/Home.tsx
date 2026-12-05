import { useEffect, useState } from 'react';
import { getExperiments } from '../api/client';
import { DetailDrawer } from '../components/DetailDrawer';
import { IconAlert, IconShield } from '../components/Icons';
import type { EvidenceRow, Meta } from '../types';
import { num, pick } from './util';

const STEPS = [
  {
    title: 'Ingest & Normalize',
    body: '892 experiments across 24 NASA PSI combustion investigations standardized into SI units with explicit measured vs. modeled provenance flags.',
  },
  {
    title: 'Hybrid SQL + Dense/BM25 RAG',
    body: 'Structured queries compile to validated read-only SQLite plans while BAAI/bge-small-en-v1.5 + BM25 RRF searches 31 NASA PSI & NTRS dossiers.',
  },
  {
    title: 'Coupled 7D Physics & ML Engine',
    body: 'Evaluates Damköhler, Peclet, and inert diluent heat-sink ratios alongside tree ensembles with 90% prediction intervals and MOC boundary curves.',
  },
  {
    title: 'Audit & Safety Dossier Export',
    body: 'Verifies inline [exp_id] citations, flags modeled rows, prescribes ISS/Orion detection and suppression protocols, and prints A4 safety certificates.',
  },
];

const BOTTLENECKS = [
  {
    title: 'Fragmented NASA PSI archives',
    body: 'Decades of ISS, Space Shuttle, and parabolic flight combustion campaigns (BASS, Saffire, FLEX, ACME, SOFIE) sit across heterogeneous tables and PDFs.',
  },
  {
    title: 'Mixed schemas & unit systems',
    body: 'Raw experimental logs mix kPa and atm, mm/s and cm/s, K and °C. IGNIS standardizes every record into a canonical 44-column SI schema before indexing.',
  },
  {
    title: 'Anomalous airflow & cross-family rates',
    body: 'Corrupt BASS-II airflow spikes (>1000 cm/s) corrupt naive averages unless quarantined, and droplet regression cannot be averaged with solid flame spread.',
  },
  {
    title: 'Zero tolerance for hallucination',
    body: 'In spacecraft fire safety, fabricated numbers are unacceptable. Every claim locks to a row citation [exp_id] and official NASA PSI investigation dossier.',
  },
];

const GUARANTEES = [
  {
    label: 'Measured by default',
    detail: '52 modeled partial-g rows are quarantined from aggregation unless an operator explicitly opts in.',
  },
  {
    label: 'Double-keyed citations',
    detail: 'Every inline [exp_id] chip verifies against both the retrieved context window and SQL row output.',
  },
  {
    label: 'Zero silent coercion',
    detail: 'Cross-family burning_rate_mms comparisons and 42 quarantined airflow readings trigger explicit diagnostics.',
  },
  {
    label: 'Offline deterministic parity',
    detail: 'SQL aggregation, 7D transport physics, and A4 safety dossier exports run deterministically even offline.',
  },
];

function selectDiverseMeasured(items: EvidenceRow[]): EvidenceRow[] {
  const authentic = items.filter((r) => {
    const fuel = String(r.fuel_material ?? '').toLowerCase();
    const notes = String(r.raw.notes ?? '').toLowerCase();
    return !fuel.includes('simulated') && !notes.includes('extrapolated');
  });
  const pool = authentic.length >= 6 ? authentic : items;
  const picked: EvidenceRow[] = [];
  const seenFamilies = new Set<string>();
  for (const row of pool) {
    const fam = row.dataset_family || 'UNKNOWN';
    if (seenFamilies.has(fam)) continue;
    seenFamilies.add(fam);
    picked.push(row);
    if (picked.length === 6) return picked;
  }
  for (const row of pool) {
    if (picked.some((p) => p.experiment_id === row.experiment_id)) continue;
    picked.push(row);
    if (picked.length === 6) break;
  }
  return picked;
}

export function Home({ meta }: { meta: Meta | null }) {
  const [sample, setSample] = useState<EvidenceRow[]>([]);
  const [selected, setSelected] = useState<EvidenceRow | null>(null);

  useEffect(() => {
    const ctl = new AbortController();
    getExperiments({ limit: 180, include_modeled: false }, ctl.signal)
      .then((r) => setSample(selectDiverseMeasured(r.items)))
      .catch(() => {});
    return () => ctl.abort();
  }, []);

  const totalRows = num(pick(meta, ['rows', 'total_rows', 'row_count', 'n_rows'])) ?? 892;
  const modeledRows = num(pick(meta, ['modeled_rows'])) ?? 52;
  const measuredRows = Math.max(0, totalRows - modeledRows);
  const campaignCount = meta?.dataset_families?.length || 30;

  return (
    <main id="main" className="ex-sheet">
      {/* FIRST VIEWPORT — SWISS EXHIBITION PLATE */}
      <section className="ex-hero-grid" aria-label="Mission overview">
        <div className="ex-hero-left">
          <div>
            <h1 className="ex-h1">
              ZERO-G FIRE
              <br />
              WITHOUT <em>BLIND SPOTS</em>
            </h1>
            <p className="ex-lead">
              Microgravity strips away buoyant lift—flames turn spherical, creep upstream into slow cabin drafts,
              and ignite at lower oxygen thresholds than 1g tests predict. IGNIS grounds 892 NASA/JAXA experiments,
              physics-informed MOC simulation, and row-verified citations in one audit bench.
            </p>
            <div className="ex-archive-line" style={{ marginTop: 14, marginBottom: 0 }}>
              NASA SPACE APPS 2026 · ARCHIVAL PSI + NTRS EVIDENCE ENGINE
            </div>
          </div>
          <div className="ex-cta-row">
            <button
              type="button"
              className="hero-cta-primary"
              onClick={() => {
                window.location.hash = '#/simulator';
              }}
            >
              Simulate Cabin Atmosphere →
            </button>
            <a className="hero-cta-secondary btn alt" href="#/ask">
              Query 892 NASA Tests
            </a>
          </div>
        </div>

        <aside className="ex-hero-right" aria-label="Gravity regime specimen comparison">
          <div className="ex-plate-bar">
            <span>SPECIMEN PLATE I · GRAVITY REGIME COMPARISON (56.5 KPA)</span>
            <span style={{ color: 'var(--accent)' }}>SAMPLE SIBAL MOC Δ −3.3% O₂</span>
          </div>

          <div className="ex-plate-stage">
            <div className="ex-specimen">
              <div>
                <div className="ex-specimen-title">1g Earth Buoyant</div>
                <div className="ex-specimen-sub">50–100 cm/s · STD-6001</div>
              </div>
              <div className="ex-specimen-visual" aria-hidden="true">
                <svg
                  width="124"
                  height="112"
                  viewBox="0 0 124 112"
                  fill="none"
                  style={{ position: 'absolute', opacity: 0.72 }}
                >
                  <path d="M12 10V102M8 20h4M8 46h4M8 72h4M8 98h4" stroke="var(--ink)" strokeWidth="1" />
                  <path d="M108 88V24M103 31l5-7 5 7" stroke="var(--accent)" strokeWidth="1.5" />
                </svg>
                <div className="ex-flame-1g" />
              </div>
              <div className="ex-moc-readout">Sample 1g MOC: 25.8% O₂</div>
            </div>

            <div className="ex-specimen">
              <div>
                <div className="ex-specimen-title">0g Orbital Diffusion</div>
                <div className="ex-specimen-sub">2–15 cm/s HVAC ventilation</div>
              </div>
              <div className="ex-specimen-visual" aria-hidden="true">
                <svg
                  width="132"
                  height="112"
                  viewBox="0 0 132 112"
                  fill="none"
                  style={{ position: 'absolute', opacity: 0.78 }}
                >
                  <path d="M12 10V102M8 20h4M8 46h4M8 72h4M8 98h4" stroke="var(--ink)" strokeWidth="1" />
                  <path d="M22 98h88M104 94l6 4-6 4" stroke="var(--cobalt)" strokeWidth="1.5" />
                </svg>
                <div className="ex-flame-0g" />
              </div>
              <div className="ex-moc-readout alert">Sample 0g MOC: 22.5% O₂</div>
            </div>
          </div>

          <div className="ex-moc-trace" aria-hidden="true">
            <div className="ex-moc-trace-head">
              <span>CONTINUOUS MOC ENVELOPE TRACE (30–110 KPA)</span>
              <span>SIBAL TEST BASELINE · 56.5 KPA</span>
            </div>
            <svg width="100%" height="72" viewBox="0 0 420 72" preserveAspectRatio="none" style={{ display: 'block' }}>
              <line x1="20" y1="16" x2="20" y2="54" stroke="var(--line-strong)" strokeWidth="1" />
              <line x1="20" y1="54" x2="404" y2="54" stroke="var(--line-strong)" strokeWidth="1" />
              <polyline
                fill="none"
                stroke="var(--cobalt)"
                strokeWidth="2"
                strokeDasharray="5 4"
                points="24,22 140,26 260,31 400,35"
              />
              <polyline
                fill="none"
                stroke="var(--accent-display)"
                strokeWidth="2.5"
                points="24,35 140,39 260,44 400,48"
              />
              <circle cx="152" cy="26.5" r="3.5" fill="var(--cobalt)" />
              <circle cx="152" cy="39.5" r="4" fill="var(--accent-display)" />
              <line x1="152" y1="26.5" x2="152" y2="39.5" stroke="var(--ink)" strokeWidth="1" />
              <text x="152" y="12" fill="var(--cobalt)" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
                1g 25.8% O₂
              </text>
              <text x="152" y="67" fill="var(--accent)" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
                0g 22.5% O₂ (Sample −3.3%)
              </text>
            </svg>
          </div>

          <div className="ex-plate-bar bottom">
            <span>SOURCE: BASS-II · SOFIE · SAFFIRE I–VI</span>
            <span>PROVENANCE LOCKED</span>
          </div>
        </aside>
      </section>

      {/* FOLD-BOTTOM KPI LEDGER */}
      <section className="ex-kpi-ledger" aria-label="Corpus scale telemetry">
        <div className="ex-kpi-cell">
          <strong>{totalRows}</strong>
          <span>Standardized PSI Tests</span>
        </div>
        <div className="ex-kpi-cell">
          <strong>{measuredRows}</strong>
          <span>Measured Flight &amp; Drop Tests</span>
        </div>
        <div className="ex-kpi-cell">
          <strong>{campaignCount}</strong>
          <span>NASA &amp; JAXA Campaigns</span>
        </div>
        <div className="ex-kpi-cell accent">
          <strong>65 / 65</strong>
          <span>Golden Benchmark Verified</span>
        </div>
      </section>

      {/* 4-STAGE ARCHITECTURE LEDGER */}
      <section className="ex-band" aria-labelledby="s-how">
        <div className="ex-band-head">
          <h2 id="s-how" className="ex-h2">
            From raw NASA PSI experimental logs to audited mission dossiers
          </h2>
          <a className="btn alt" href="#/dashboard">
            Inspect Corpus Coverage →
          </a>
        </div>
        <div className="ex-ledger-4">
          {STEPS.map((s) => (
            <article key={s.title} className="ex-ledger-cell">
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* MEASURED TELEMETRY SPECIMENS */}
      {sample.length > 0 && (
        <section className="ex-band" aria-labelledby="s-live">
          <div className="ex-band-head">
            <h2 id="s-live" className="ex-h2">
              Measured NASA microgravity experiments from the indexed store
            </h2>
            <a className="btn alt" href="#/explorer">
              Browse 892-Row Explorer →
            </a>
          </div>
          <div className="ex-exp-grid">
            {sample.map((r) => {
              const id = String(r.experiment_id ?? '');
              const burnRate = r.raw.burning_rate_mms as number | null | undefined;
              const flameTemp = r.raw.flame_temp_k as number | null | undefined;
              const notes = String(
                r.raw.notes ?? r.extinction_outcome ?? 'Inspect 44-column provenance record.',
              );
              return (
                <button
                  key={id}
                  type="button"
                  className="nx-card ex-exp-card"
                  style={{ marginBottom: 0 }}
                  onClick={() => setSelected(r)}
                >
                  <div>
                    <div className="row between" style={{ marginBottom: 6 }}>
                      <span className="nx-card-num">{id}</span>
                      <span className="tag d">{r.gravity_condition ?? '0g'}</span>
                    </div>
                    <h3 style={{ marginBottom: 6 }}>
                      {r.fuel_material ?? 'Fuel Specimen'} · {r.dataset_family ?? 'PSI'}
                    </h3>
                    <p className="k" style={{ margin: 0 }}>
                      {notes}
                    </p>
                  </div>
                  <div className="nx-exp-meta">
                    <div>
                      <span className="k">O₂</span>
                      <b>{r.oxygen_pct != null ? `${r.oxygen_pct}%` : '—'}</b>
                    </div>
                    <div>
                      <span className="k">Burn rate</span>
                      <b>{burnRate != null ? `${burnRate} mm/s` : '—'}</b>
                    </div>
                    <div>
                      <span className="k">Temp</span>
                      <b>{flameTemp != null ? `${flameTemp} K` : '—'}</b>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* BOTTLENECKS + EPISTEMIC GUARANTEES */}
      <section className="ex-band" aria-labelledby="s-trust">
        <div className="ex-two-col">
          <div>
            <h2 id="s-prob" className="ex-h2" style={{ marginBottom: 18 }}>
              Four bottlenecks between orbital telemetry and engineering decisions
            </h2>
            <ul className="nx-list">
              {BOTTLENECKS.map((p) => (
                <li key={p.title}>
                  <span style={{ color: 'var(--accent)', marginTop: 2 }}>
                    <IconAlert size={16} />
                  </span>
                  <div>
                    <strong style={{ display: 'block', marginBottom: 4 }}>{p.title}</strong>
                    <span className="k">{p.body}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 id="s-trust" className="ex-h2" style={{ marginBottom: 18 }}>
              Engineered to refuse before it fabricates
            </h2>
            <ul className="nx-list">
              {GUARANTEES.map((g) => (
                <li key={g.label}>
                  <span style={{ color: 'var(--cobalt)', marginTop: 2 }}>
                    <IconShield size={16} />
                  </span>
                  <div>
                    <strong style={{ display: 'block', marginBottom: 4 }}>{g.label}</strong>
                    <span className="k">{g.detail}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="nx-cta">
          <div>
            <h2 style={{ marginBottom: 4 }}>Built by the Flame in Freefall (IGNIS) Team</h2>
            <p className="k" style={{ margin: 0 }}>
              2026 NASA Space Apps Challenge · Full provenance across 30 combustion campaigns and 31 PSI/NTRS dossiers.
            </p>
          </div>
          <div className="nx-actions">
            <a className="btn alt" href="#/team">
              Meet the Team
            </a>
            <a className="btn" href="#/simulator">
              Launch Risk Simulator →
            </a>
          </div>
        </div>
      </section>

      {selected && <DetailDrawer row={selected} onClose={() => setSelected(null)} />}
    </main>
  );
}
