import { useEffect, useRef, useState } from 'react';
import {
  generateSafetyDossier,
  simulateRisk,
  type FlammabilityEnvelope,
  type MissionSafetyDossier,
  type RiskSimulationResult,
} from '../api/client';
import {
  IconAlert,
  IconChart,
  IconDocument,
  IconDownload,
  IconEye,
  IconFlame,
  IconPrinter,
  IconScale,
  IconShield,
} from '../components/Icons';

const POPULAR_MATERIALS = [
  'SIBAL (Cotton-Fiberglass Blend)',
  'PMMA (Acrylic)',
  'Overheated Kapton-Insulated Wire',
  'Overheated PTFE-Insulated Wire (AWG 20)',
  'Overheated Silicone Rubber Cable',
  'Nomex (Aramid)',
  'Velcro Hook-and-Loop (Nylon)',
  'Cotton Textile Blend',
  'Flexible Polyurethane Foam (Open-Cell)',
  'Methanol',
  'n-Heptane',
  'Ethanol (Pure)',
  'Cellulose Filter Paper Stack',
];

function riskToRgba(score: number): string {
  const s = Math.max(0, Math.min(1, score));
  if (s < 0.35) {
    const t = s / 0.35;
    const r = Math.round(16 + t * 218);
    const g = Math.round(115 + t * 64);
    const b = Math.round(80 - t * 60);
    return `rgba(${r}, ${g}, ${b}, 0.78)`;
  }
  if (s < 0.7) {
    const t = (s - 0.35) / 0.35;
    const r = Math.round(234 + t * 15);
    const g = Math.round(179 - t * 85);
    const b = Math.round(20 - t * 10);
    return `rgba(${r}, ${g}, ${b}, 0.82)`;
  }
  const t = (s - 0.7) / 0.3;
  const r = Math.round(249 - t * 30);
  const g = Math.round(94 - t * 68);
  const b = Math.round(10 + t * 20);
  return `rgba(${r}, ${g}, ${b}, 0.88)`;
}

function MocEnvelopeCanvas({
  envelope,
  oxygen,
  pressure,
  onSelectPoint,
}: {
  envelope: FlammabilityEnvelope;
  oxygen: number;
  pressure: number;
  onSelectPoint: (pKpa: number, o2Pct: number) => void;
}) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let ctx: CanvasRenderingContext2D | null;
    try {
      ctx = canvas.getContext('2d');
    } catch {
      ctx = null;
    }
    if (!ctx) return;

    const W = canvas.width;
    const H = canvas.height;
    const padL = 52;
    const padR = 20;
    const padT = 26;
    const padB = 42;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const pGrid = envelope.pressure_grid_kpa;
    const o2Grid = envelope.oxygen_grid_pct;
    const zMat = envelope.risk_matrix;
    if (!pGrid.length || !o2Grid.length || !zMat.length) return;

    const pMin = pGrid[0];
    const pMax = pGrid[pGrid.length - 1];
    const o2Min = o2Grid[0];
    const o2Max = o2Grid[o2Grid.length - 1];

    const toX = (p: number) => padL + ((p - pMin) / (pMax - pMin)) * plotW;
    const toY = (o2: number) => padT + plotH - ((o2 - o2Min) / (o2Max - o2Min)) * plotH;

    ctx.fillStyle = '#141518';
    ctx.fillRect(0, 0, W, H);

    // 1. Draw 19x19 risk contour cells
    const cellW = plotW / Math.max(1, pGrid.length - 1);
    const cellH = plotH / Math.max(1, o2Grid.length - 1);
    for (let r = 0; r < o2Grid.length; r++) {
      for (let c = 0; c < pGrid.length; c++) {
        const val = zMat[r]?.[c] ?? 0;
        const cx = toX(pGrid[c]) - cellW / 2;
        const cy = toY(o2Grid[r]) - cellH / 2;
        ctx.fillStyle = riskToRgba(val);
        ctx.fillRect(
          Math.max(padL, cx),
          Math.max(padT, cy),
          Math.min(cellW + 1, padL + plotW - Math.max(padL, cx)),
          Math.min(cellH + 1, padT + plotH - Math.max(padT, cy)),
        );
      }
    }

    // 2. Draw 1g NASA-STD-6001 MOC dashed curve
    ctx.save();
    ctx.strokeStyle = '#4ade80';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([6, 5]);
    ctx.beginPath();
    envelope.moc_1g_std6001_o2_pct.forEach((mocVal, idx) => {
      const x = toX(pGrid[idx]);
      const y = toY(Math.min(o2Max, Math.max(o2Min, mocVal)));
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.restore();

    // 3. Draw 0g Microgravity MOC solid cyan boundary curve
    ctx.save();
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    envelope.moc_0g_o2_pct.forEach((mocVal, idx) => {
      const x = toX(pGrid[idx]);
      const y = toY(Math.min(o2Max, Math.max(o2Min, mocVal)));
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.restore();

    // 4. Overlay historical experiment points
    for (const pt of envelope.material_experiments) {
      if (pt.pressure_kpa < pMin || pt.pressure_kpa > pMax) continue;
      if (pt.oxygen_pct < o2Min || pt.oxygen_pct > o2Max) continue;
      const x = toX(pt.pressure_kpa);
      const y = toY(pt.oxygen_pct);
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fillStyle = pt.sustained ? '#ef4444' : '#22c55e';
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // 5. Reference Spacecraft Regimes
    const refs = [
      { label: 'ISS (21%)', p: 101.3, o2: 21.0 },
      { label: 'Exploration (26.5%)', p: 70.3, o2: 26.5 },
      { label: 'Artemis SEA (34%)', p: 56.5, o2: 34.0 },
    ];
    ctx.font = '600 10.5px Inter, sans-serif';
    for (const rm of refs) {
      const rx = toX(rm.p);
      const ry = toY(rm.o2);
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(rx, ry, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#141518';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      const tw = ctx.measureText(rm.label).width;
      const lx = Math.min(padL + plotW - tw - 8, Math.max(padL + 4, rx - tw / 2));
      const ly = Math.max(padT + 14, ry - 11);
      ctx.fillStyle = 'rgba(20, 21, 24, 0.88)';
      ctx.fillRect(lx - 4, ly - 10, tw + 8, 14);
      ctx.fillStyle = '#f8fafc';
      ctx.fillText(rm.label, lx, ly + 1);
    }

    // 6. Selected User Operating Point
    const ux = toX(Math.min(pMax, Math.max(pMin, pressure)));
    const uy = toY(Math.min(o2Max, Math.max(o2Min, oxygen)));
    ctx.save();
    ctx.fillStyle = '#facc15';
    ctx.strokeStyle = '#141518';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(ux, uy, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.font = '700 11px IBM Plex Mono, monospace';
    const clampedHint = oxygen > o2Max ? ' [map edge 45%]' : '';
    const selLabel = `Selected (${oxygen.toFixed(1)}% O₂, ${pressure.toFixed(1)} kPa)${clampedHint}`;
    const sw = ctx.measureText(selLabel).width;
    const sx = Math.min(padL + plotW - sw - 8, Math.max(padL + 6, ux - sw / 2));
    const sy = uy + 24 > padT + plotH - 8 ? uy - 15 : uy + 20;
    ctx.fillStyle = 'rgba(20, 21, 24, 0.92)';
    ctx.fillRect(sx - 5, sy - 11, sw + 10, 15);
    ctx.fillStyle = '#fef08a';
    ctx.fillText(selLabel, sx, sy);
    ctx.restore();

    // 7. Axes labels & ticks
    ctx.strokeStyle = 'rgba(242, 239, 233, 0.45)';
    ctx.lineWidth = 1;
    ctx.strokeRect(padL, padT, plotW, plotH);

    ctx.fillStyle = '#e2e8f0';
    ctx.font = '11px IBM Plex Mono, monospace';
    for (const pTick of [30, 50, 70, 90, 110]) {
      const tx = toX(pTick);
      ctx.fillText(`${pTick}`, tx - 10, H - 22);
    }
    for (const o2Tick of [15, 25, 35, 45]) {
      const ty = toY(o2Tick);
      ctx.fillText(`${o2Tick}%`, 12, ty + 4);
    }
    ctx.fillText('Cabin Pressure (kPa) — Click map to set operating point', padL + 55, H - 6);
  }, [envelope, oxygen, pressure]);

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = ref.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const cx = (e.clientX - rect.left) * scaleX;
    const cy = (e.clientY - rect.top) * scaleY;

    const padL = 52;
    const padR = 20;
    const padT = 26;
    const padB = 42;
    const plotW = canvas.width - padL - padR;
    const plotH = canvas.height - padT - padB;
    if (cx < padL || cx > padL + plotW || cy < padT || cy > padT + plotH) return;

    const pGrid = envelope.pressure_grid_kpa;
    const o2Grid = envelope.oxygen_grid_pct;
    const pMin = pGrid[0];
    const pMax = pGrid[pGrid.length - 1];
    const o2Min = o2Grid[0];
    const o2Max = o2Grid[o2Grid.length - 1];

    const newP = Math.round((pMin + ((cx - padL) / plotW) * (pMax - pMin)) * 2) / 2;
    const newO2 = Math.round((o2Min + (1 - (cy - padT) / plotH) * (o2Max - o2Min)) * 2) / 2;
    onSelectPoint(newP, newO2);
  };

  return (
    <canvas
      ref={ref}
      width={520}
      height={340}
      onClick={handleClick}
      style={{
        width: '100%',
        height: 'auto',
        borderRadius: 2,
        border: '1px solid var(--line-strong)',
        cursor: 'crosshair',
        display: 'block',
      }}
    />
  );
}

function AirflowQuenchCanvas({
  envelope,
  oxygen,
  airflow,
  onSelectFlow,
}: {
  envelope: FlammabilityEnvelope;
  oxygen: number;
  airflow: number;
  onSelectFlow: (flowCms: number, o2Pct: number) => void;
}) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let ctx: CanvasRenderingContext2D | null;
    try {
      ctx = canvas.getContext('2d');
    } catch {
      ctx = null;
    }
    if (!ctx) return;

    const W = canvas.width;
    const H = canvas.height;
    const padL = 52;
    const padR = 20;
    const padT = 26;
    const padB = 42;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const fGrid = envelope.airflow_grid_cms;
    const o2Grid = envelope.oxygen_grid_pct;
    const zMat = envelope.airflow_risk_matrix;
    if (!fGrid.length || !o2Grid.length || !zMat.length) return;

    const fMin = fGrid[0];
    const fMax = fGrid[fGrid.length - 1];
    const o2Min = o2Grid[0];
    const o2Max = o2Grid[o2Grid.length - 1];

    const toX = (f: number) => padL + ((f - fMin) / (fMax - fMin)) * plotW;
    const toY = (o2: number) => padT + plotH - ((o2 - o2Min) / (o2Max - o2Min)) * plotH;

    ctx.fillStyle = '#141518';
    ctx.fillRect(0, 0, W, H);

    const cellW = plotW / Math.max(1, fGrid.length - 1);
    const cellH = plotH / Math.max(1, o2Grid.length - 1);
    for (let r = 0; r < o2Grid.length; r++) {
      for (let c = 0; c < fGrid.length; c++) {
        const val = zMat[r]?.[c] ?? 0;
        const cx = toX(fGrid[c]) - cellW / 2;
        const cy = toY(o2Grid[r]) - cellH / 2;
        ctx.fillStyle = riskToRgba(val);
        ctx.fillRect(
          Math.max(padL, cx),
          Math.max(padT, cy),
          Math.min(cellW + 1, padL + plotW - Math.max(padL, cx)),
          Math.min(cellH + 1, padT + plotH - Math.max(padT, cy)),
        );
      }
    }

    // Quenching (<1.5 cm/s) and Blowoff (>32 cm/s) lines
    ctx.save();
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    const qX = toX(1.5);
    ctx.beginPath();
    ctx.moveTo(qX, padT);
    ctx.lineTo(qX, padT + plotH);
    ctx.stroke();

    ctx.strokeStyle = '#c084fc';
    const bX = toX(32.0);
    ctx.beginPath();
    ctx.moveTo(bX, padT);
    ctx.lineTo(bX, padT + plotH);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = '#e0f2fe';
    ctx.font = '600 10px Inter, sans-serif';
    ctx.fillText('Quench (<1.5 cm/s)', qX + 4, padT + 14);
    ctx.fillText('Blowoff (>32 cm/s)', bX - 96, padT + 14);

    // Selected operating point
    const ux = toX(Math.min(fMax, Math.max(fMin, airflow)));
    const uy = toY(Math.min(o2Max, Math.max(o2Min, oxygen)));
    ctx.fillStyle = '#facc15';
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(ux, uy, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = 'rgba(242, 239, 233, 0.45)';
    ctx.lineWidth = 1;
    ctx.strokeRect(padL, padT, plotW, plotH);

    ctx.fillStyle = '#e2e8f0';
    ctx.font = '11px IBM Plex Mono, monospace';
    for (const fTick of [0, 10, 20, 30, 40, 50]) {
      const tx = toX(fTick);
      ctx.fillText(`${fTick}`, tx - 8, H - 22);
    }
    for (const o2Tick of [15, 25, 35, 45]) {
      const ty = toY(o2Tick);
      ctx.fillText(`${o2Tick}%`, 12, ty + 4);
    }
    ctx.fillText('HVAC Airflow Velocity (cm/s) — Click map to adjust flow', padL + 45, H - 6);
  }, [envelope, oxygen, airflow]);

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = ref.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const cx = (e.clientX - rect.left) * scaleX;
    const cy = (e.clientY - rect.top) * scaleY;

    const padL = 52;
    const padR = 20;
    const padT = 26;
    const padB = 42;
    const plotW = canvas.width - padL - padR;
    const plotH = canvas.height - padT - padB;
    if (cx < padL || cx > padL + plotW || cy < padT || cy > padT + plotH) return;

    const fGrid = envelope.airflow_grid_cms;
    const o2Grid = envelope.oxygen_grid_pct;
    const fMin = fGrid[0];
    const fMax = fGrid[fGrid.length - 1];
    const o2Min = o2Grid[0];
    const o2Max = o2Grid[o2Grid.length - 1];

    const newFlow = Math.round((fMin + ((cx - padL) / plotW) * (fMax - fMin)) * 2) / 2;
    const newO2 = Math.round((o2Min + (1 - (cy - padT) / plotH) * (o2Max - o2Min)) * 2) / 2;
    onSelectFlow(newFlow, newO2);
  };

  return (
    <canvas
      ref={ref}
      width={520}
      height={340}
      onClick={handleClick}
      style={{
        width: '100%',
        height: 'auto',
        borderRadius: 2,
        border: '1px solid var(--line-strong)',
        cursor: 'crosshair',
        display: 'block',
      }}
    />
  );
}

export function Simulator() {
  const [oxygen, setOxygen] = useState<number>(34.0);
  const [pressure, setPressure] = useState<number>(56.5);
  const [airflow, setAirflow] = useState<number>(10.0);
  const [material, setMaterial] = useState<string>(POPULAR_MATERIALS[0]);
  const [res, setRes] = useState<RiskSimulationResult | null>(null);
  const [dossier, setDossier] = useState<MissionSafetyDossier | null>(null);
  const [dossierLoading, setDossierLoading] = useState<boolean>(false);
  const [copiedMd, setCopiedMd] = useState<boolean>(false);

  useEffect(() => {
    const ctl = new AbortController();
    simulateRisk(
      {
        oxygen_pct: oxygen,
        pressure_kpa: pressure,
        airflow_velocity_cms: airflow,
        fuel_material: material,
      },
      ctl.signal,
    )
      .then((next) => {
        setRes(next);
        setDossier(null);
      })
      .catch(() => undefined);
    return () => ctl.abort();
  }, [oxygen, pressure, airflow, material]);

  const applyPreset = (o2: number, kpa: number, flow: number) => {
    setOxygen(o2);
    setPressure(kpa);
    setAirflow(flow);
  };

  const fetchDossier = async (): Promise<MissionSafetyDossier | null> => {
    setDossierLoading(true);
    try {
      const d = await generateSafetyDossier({
        oxygen_pct: oxygen,
        pressure_kpa: pressure,
        airflow_velocity_cms: airflow,
        fuel_material: material,
      });
      setDossier(d);
      return d;
    } catch {
      return null;
    } finally {
      setDossierLoading(false);
    }
  };

  const handleDownloadMarkdown = async () => {
    const d = await fetchDossier();
    if (!d) return;
    const blob = new Blob([d.markdown_report], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${d.dossier_id}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handlePrintPdfDossier = async () => {
    // Open tab synchronously within click gesture before async fetch so Firefox/Chrome don't block it
    const win = window.open('', '_blank');
    if (win) {
      win.document.open();
      win.document.write('<!doctype html><html><body style="font-family:sans-serif;padding:24px;">Compiling IGNIS Mission Fire-Safety Dossier…</body></html>');
      win.document.close();
    }
    const d = dossier ?? (await fetchDossier());
    if (!d) {
      win?.close();
      return;
    }
    if (win) {
      win.document.open();
      win.document.write(d.html_printable);
      win.document.close();
      win.focus();
    } else {
      // Fallback: download self-contained printable HTML certificate
      const blob = new Blob([d.html_printable], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${d.dossier_id}.html`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  const handleCopyMarkdown = async () => {
    const d = dossier ?? (await fetchDossier());
    if (!d) return;
    try {
      await navigator.clipboard.writeText(d.markdown_report);
      setCopiedMd(true);
      window.setTimeout(() => setCopiedMd(false), 2500);
    } catch {
      /* ignore clipboard error */
    }
  };

  return (
    <main className="nx-page" id="main">
      <header className="nx-head">
        <h1 className="sm">Spacecraft &amp; Lunar Habitat Flammability Simulator</h1>
        <p className="nx-lead">
          Random Forest + coupled 7-feature microgravity physics trained on 840 physical tests. Inspect the 2D
          Minimum Oxygen Concentration (MOC) curve (0g vs. 1g NASA-STD-6001) and the 5 closest historical NASA/JAXA matches.
        </p>
      </header>

      <div className="nx-actions" style={{ marginBottom: 20 }}>
        {[
          { label: 'ISS Standard (21% O₂, 101.3 kPa)', o2: 21.0, kpa: 101.3, flow: 8.0 },
          { label: 'Artemis Lunar Habitat (34% O₂, 56.5 kPa)', o2: 34.0, kpa: 56.5, flow: 10.0 },
          { label: 'Lunar Interim (30% O₂, 70.3 kPa / 10.2 psi)', o2: 30.0, kpa: 70.3, flow: 6.0 },
          { label: 'EVA Spacesuit (100% O₂, 29.6 kPa / 4.3 psi)', o2: 100.0, kpa: 29.6, flow: 2.0 },
          { label: 'ACME CFI-G Extreme (85% O₂, 101.3 kPa)', o2: 85.0, kpa: 101.3, flow: 4.0 },
          { label: 'Fans Off / Quiescent (21% O₂, 0 cm/s)', o2: 21.0, kpa: 101.3, flow: 0.0 },
        ].map((p) => {
          const isActive =
            Math.abs(oxygen - p.o2) < 0.05 &&
            Math.abs(pressure - p.kpa) < 0.05 &&
            Math.abs(airflow - p.flow) < 0.05;
          return (
            <button
              key={p.label}
              type="button"
              className={isActive ? 'nx-btn' : 'nx-btn ghost'}
              aria-pressed={isActive}
              onClick={() => applyPreset(p.o2, p.kpa, p.flow)}
            >
              {p.label}
            </button>
          );
        })}
      </div>

      <section className="nx-card" style={{ marginBottom: 22 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: 18,
          }}
        >
          <div>
            <label className="lbl-strong" htmlFor="sim-o2">
              Cabin Oxygen: <span className="mono">{oxygen.toFixed(1)}% O₂</span>
            </label>
            <input
              id="sim-o2"
              type="range"
              min={12}
              max={100}
              step={0.5}
              value={oxygen}
              onChange={(e) => setOxygen(Number(e.target.value))}
            />
          </div>

          <div>
            <label className="lbl-strong" htmlFor="sim-kpa">
              Cabin Pressure:{' '}
              <span className="mono">
                {pressure.toFixed(1)} kPa ({(pressure * 0.145038).toFixed(1)} psi)
              </span>
            </label>
            <input
              id="sim-kpa"
              type="range"
              min={20}
              max={120}
              step={0.5}
              value={pressure}
              onChange={(e) => setPressure(Number(e.target.value))}
            />
          </div>

          <div>
            <label className="lbl-strong" htmlFor="sim-flow">
              HVAC Airflow: <span className="mono">{airflow.toFixed(1)} cm/s</span>
            </label>
            <input
              id="sim-flow"
              type="range"
              min={0}
              max={55}
              step={0.5}
              value={airflow}
              onChange={(e) => setAirflow(Number(e.target.value))}
            />
          </div>

          <div>
            <label className="lbl-strong" htmlFor="sim-mat">
              Fuel / Specimen Material
            </label>
            <select
              id="sim-mat"
              value={material}
              onChange={(e) => setMaterial(e.target.value)}
            >
              {POPULAR_MATERIALS.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {res && (
        <>
          <div className="nx-stats" style={{ marginBottom: 16 }}>
            <div className={'nx-stat ' + (res.risk_level === 'CRITICAL' || res.risk_level === 'HIGH' ? 'red' : '')}>
              <b>
                {res.risk_level} ({res.risk_score.toFixed(2)})
              </b>
              <span>
                Flammability Risk Level
                {res.uncertainty
                  ? ` · Confidence: ${res.uncertainty.confidence_level} (${(res.uncertainty.confidence_score * 100).toFixed(0)}%)`
                  : ' (0–1.0)'}
              </span>
            </div>
            <div className="nx-stat">
              <b>
                {(res.sustained_burn_probability * 100).toFixed(1)}%
                {res.uncertainty ? ` ± ${(res.uncertainty.sustained_prob_std * 100).toFixed(1)}%` : ''}
              </b>
              <span>Sustained Burn Probability (Ensemble ±1σ)</span>
            </div>
            <div className="nx-stat">
              <b>{res.predicted_burning_rate_mms.toFixed(2)} mm/s</b>
              <span>
                Predicted Burn Rate
                {res.uncertainty
                  ? ` (90% CI: ${res.uncertainty.burning_rate_ci90_mms[0].toFixed(2)}–${res.uncertainty.burning_rate_ci90_mms[1].toFixed(2)})`
                  : ''}
              </span>
            </div>
            <div className="nx-stat">
              <b>{res.predicted_flame_temp_k.toFixed(0)} K</b>
              <span>
                Predicted Flame Temp
                {res.uncertainty
                  ? ` (90% CI: ${res.uncertainty.flame_temp_ci90_k[0].toFixed(0)}–${res.uncertainty.flame_temp_ci90_k[1].toFixed(0)} K)`
                  : ''}
              </span>
            </div>
          </div>

          {res.physics_diagnostics && (
            <section style={{ marginBottom: 20 }} aria-label="Physics-Informed Nondimensional Diagnostics">
              <div className="row between" style={{ marginBottom: 10 }}>
                <h3 style={{ margin: 0, fontSize: 16, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <IconFlame size={16} />
                  <span>Physics-Informed Nondimensional Diagnostics (7-Feature Coupled Engine)</span>
                </h3>
                <span className="tag d mono">
                  {res.physics_diagnostics.transport_regime} · Pe={res.physics_diagnostics.peclet_transport_factor.toFixed(2)}
                </span>
              </div>
              <div className="nx-stats" style={{ margin: 0 }}>
                <div className="nx-stat">
                  <b className="small">{res.physics_diagnostics.oxygen_partial_pressure_kpa.toFixed(2)} kPa</b>
                  <span>
                    O₂ Partial Pressure · {res.physics_diagnostics.normoxic_po2_ratio.toFixed(2)}× Earth Normoxic (21.27 kPa)
                  </span>
                </div>
                <div className="nx-stat">
                  <b className="small">{res.physics_diagnostics.diluent_to_o2_ratio.toFixed(2)} : 1</b>
                  <span>Inert Diluent Heat-Sink (N₂/O₂) · Earth Air 3.76 : 1</span>
                </div>
                <div className="nx-stat">
                  <b className="small" style={{ color: 'var(--cobalt)', whiteSpace: 'nowrap' }}>
                    {res.physics_diagnostics.moc_0g_limit_o2_pct.toFixed(1)}% vs.{' '}
                    <span style={{ color: 'var(--ok)' }}>
                      {res.physics_diagnostics.moc_1g_std6001_limit_o2_pct.toFixed(1)}%
                    </span>
                  </b>
                  <span>
                    0g vs. 1g STD-6001 MOC · Ignites{' '}
                    {(
                      res.physics_diagnostics.moc_1g_std6001_limit_o2_pct -
                      res.physics_diagnostics.moc_0g_limit_o2_pct
                    ).toFixed(1)}
                    % O₂ lower
                  </span>
                </div>
                <div className={'nx-stat ' + (res.physics_diagnostics.moc_safety_margin_o2_pct < 0 ? 'red' : '')}>
                  <b
                    className="small"
                    style={{
                      color: res.physics_diagnostics.moc_safety_margin_o2_pct >= 0 ? 'var(--ok)' : 'var(--st-err)',
                    }}
                  >
                    {res.physics_diagnostics.moc_safety_margin_o2_pct >= 0 ? '+' : ''}
                    {res.physics_diagnostics.moc_safety_margin_o2_pct.toFixed(1)}% O₂
                  </b>
                  <span>
                    0g MOC Safety Margin ·{' '}
                    {res.physics_diagnostics.moc_safety_margin_o2_pct >= 0
                      ? 'Below 0g self-sustained limit'
                      : 'Exceeds 0g MOC flammability boundary'}
                  </span>
                </div>
              </div>
            </section>
          )}

          <section className="nx-card" style={{ marginBottom: 22 }}>
            <h3 style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <IconChart size={16} />
              <span>Interactive 2D Flammability Envelope &amp; MOC Boundary Curves</span>
            </h3>
            <p className="k" style={{ marginBottom: 14, marginTop: 4 }}>
              <strong>Left:</strong> Pressure vs. O₂ surface showing the{' '}
              <span style={{ color: 'var(--cobalt)', fontWeight: 600 }}>0g Microgravity MOC Boundary (solid cyan line)</span> vs.{' '}
              <span style={{ color: 'var(--ok)', fontWeight: 600 }}>1g NASA-STD-6001 MOC (dashed green line)</span>.{' '}
              <strong>Right:</strong> Ventilation U-curve showing Diffusive Quenching (&lt;1.5 cm/s) vs. High-Flow
              Blowoff (&gt;32 cm/s). Click either map to update parameters.
            </p>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
                gap: 18,
              }}
            >
              <div>
                <MocEnvelopeCanvas
                  envelope={res.envelope}
                  oxygen={oxygen}
                  pressure={pressure}
                  onSelectPoint={(newP, newO2) => {
                    setPressure(newP);
                    setOxygen(newO2);
                  }}
                />
              </div>
              <div>
                <AirflowQuenchCanvas
                  envelope={res.envelope}
                  oxygen={oxygen}
                  airflow={airflow}
                  onSelectFlow={(newFlow, newO2) => {
                    setAirflow(newFlow);
                    setOxygen(newO2);
                  }}
                />
              </div>
            </div>
          </section>

          <div className="nx-grid two" style={{ marginBottom: 22 }}>
            <article className="nx-card" style={{ marginBottom: 0 }}>
              <h3 style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <IconScale size={16} />
                <span>1g NASA-STD-6001 vs. Microgravity Comparison</span>
              </h3>
              <p style={{ marginTop: 8, marginBottom: 0 }}>{res.std6001_comparison}</p>
            </article>
            <article className="nx-card" style={{ marginBottom: 0 }}>
              <h3 style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <IconShield size={16} />
                <span>Recommended Spacecraft Fire-Safety Controls</span>
              </h3>
              <ul style={{ margin: '8px 0 0', paddingLeft: 20, color: 'var(--ink)' }}>
                {res.recommendations.map((rec) => (
                  <li key={rec} style={{ marginBottom: 6 }}>
                    {rec}
                  </li>
                ))}
              </ul>
            </article>
          </div>

          {res.detection_suppression && (
            <section className="nx-card" style={{ marginBottom: 22 }}>
              <div className="row between" style={{ marginBottom: 14 }}>
                <div>
                  <div className="nx-card-num" style={{ marginBottom: 4 }}>
                    SAME · SAME-R · DAFT / DAFT-2 · SLICE · SAFFIRE IV–VI · MGM
                  </div>
                  <h3 style={{ margin: 0, fontSize: 18, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    <IconAlert size={16} />
                    <span>Spacecraft Fire Detection, Suppression &amp; Post-Fire Cleanup Advisor</span>
                  </h3>
                </div>
                <span
                  className="tag mono"
                  style={{
                    color: res.detection_suppression.estimated_peak_co_ppm >= 55 ? 'var(--st-err)' : 'var(--ok)',
                    borderColor: res.detection_suppression.estimated_peak_co_ppm >= 55 ? 'var(--st-err)' : 'var(--ok)',
                    background: 'transparent',
                  }}
                >
                  Peak CO: {res.detection_suppression.estimated_peak_co_ppm.toFixed(0)} ppm ·{' '}
                  {res.detection_suppression.co_toxicity_level}
                </span>
              </div>

              {/* 1. Smoke Detector Modality & Aerosol Physics */}
              <div
                className="nx-grid"
                style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 16, marginBottom: 18 }}
              >
                <div className="nx-bay">
                  <div className="k" style={{ fontSize: 11, textTransform: 'uppercase' }}>
                    Optimal Smoke Detector Modality (SAME / SAME-R)
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--cobalt)', marginTop: 4 }}>
                    {res.detection_suppression.recommended_detector_modality}
                  </div>
                  <p className="k" style={{ marginTop: 8, lineHeight: 1.5, color: 'var(--ink)' }}>
                    {res.detection_suppression.detector_rationale}
                  </p>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(3, 1fr)',
                      gap: 8,
                      marginTop: 12,
                      paddingTop: 10,
                      borderTop: '1px solid var(--line)',
                    }}
                  >
                    <div>
                      <div className="k" style={{ fontSize: 11 }}>
                        0g Smoke CMD
                      </div>
                      <div className="mono" style={{ fontSize: 16, fontWeight: 700, color: 'var(--ink)' }}>
                        {res.detection_suppression.smoke_cmd_0g_um.toFixed(2)} μm
                      </div>
                      <div className="k" style={{ fontSize: 10.5 }}>
                        vs. {res.detection_suppression.smoke_cmd_1g_um.toFixed(2)} μm in 1g
                      </div>
                    </div>
                    <div>
                      <div className="k" style={{ fontSize: 11 }}>
                        Laser Photoelectric
                      </div>
                      <div className="mono" style={{ fontSize: 16, fontWeight: 700, color: 'var(--ok)' }}>
                        {(res.detection_suppression.photoelectric_sensitivity * 100).toFixed(0)}%
                      </div>
                      <div className="k" style={{ fontSize: 10.5 }}>
                        0g Mie scattering
                      </div>
                    </div>
                    <div>
                      <div className="k" style={{ fontSize: 11 }}>
                        Ionization (Am-241)
                      </div>
                      <div className="mono" style={{ fontSize: 16, fontWeight: 700, color: 'var(--st-warn)' }}>
                        {(res.detection_suppression.ionization_sensitivity * 100).toFixed(0)}%
                      </div>
                      <div className="k" style={{ fontSize: 10.5 }}>
                        Alarm ~{res.detection_suppression.estimated_alarm_time_s.toFixed(0)}s
                      </div>
                    </div>
                  </div>
                </div>

                {/* Lunar Dust Discrimination & CO Toxicity Warning */}
                <div className="nx-bay" style={{ borderColor: 'var(--st-warn)' }}>
                  <div className="k" style={{ fontSize: 11, textTransform: 'uppercase' }}>
                    CO Toxicity &amp; Lunar Regolith False-Alarm Mitigation (DAFT / MGM / SAFFIRE)
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'baseline',
                      flexWrap: 'wrap',
                      gap: 8,
                      marginTop: 6,
                    }}
                  >
                    <span className="mono" style={{ fontSize: 18, fontWeight: 800, color: 'var(--accent)' }}>
                      Est. Peak CO: {res.detection_suppression.estimated_peak_co_ppm.toFixed(1)} ppm
                    </span>
                    <span className="k mono" style={{ fontSize: 11 }}>
                      1-hr SMAC: {res.detection_suppression.nasa_smac_1hr_co_ppm} ppm · 24-hr:{' '}
                      {res.detection_suppression.nasa_smac_24hr_co_ppm} ppm
                    </span>
                  </div>
                  <div style={{ marginTop: 8 }}>
                    <div className="k" style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--ink)' }}>
                      Toxic Pyrolysis Byproducts to Monitor:
                    </div>
                    <ul style={{ margin: '4px 0 8px', paddingLeft: 18, fontSize: 12.5, color: 'var(--ink)' }}>
                      {res.detection_suppression.secondary_toxic_byproducts.map((gas) => (
                        <li key={gas}>{gas}</li>
                      ))}
                    </ul>
                  </div>
                  <p
                    className="k"
                    style={{
                      margin: 0,
                      paddingTop: 8,
                      borderTop: '1px solid var(--line)',
                      fontSize: 12,
                      lineHeight: 1.45,
                    }}
                  >
                    {res.detection_suppression.lunar_dust_discrimination_note}
                  </p>
                </div>
              </div>

              {/* 2. Extinguishant Selection Matrix (SLICE-001..008) */}
              <div style={{ marginBottom: 18 }}>
                <div className="row between" style={{ marginBottom: 10 }}>
                  <h4 style={{ margin: 0, fontSize: 15 }}>
                    Spacecraft Fire Suppressant Comparison (SLICE-001..008 &amp; ISS/Orion PFE)
                  </h4>
                  <span className="k mono" style={{ fontSize: 12, color: 'var(--cobalt)' }}>
                    Primary: {res.detection_suppression.primary_extinguishant}
                  </span>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                    gap: 12,
                  }}
                >
                  {res.detection_suppression.extinguishant_options.map((opt) => (
                    <div
                      key={opt.agent_name}
                      className="nx-bay"
                      style={{
                        borderColor: opt.suitability === 'OPTIMAL' ? 'var(--ok)' : 'var(--line)',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 6 }}>
                        <span
                          className="tag mono"
                          style={{
                            color:
                              opt.suitability === 'OPTIMAL'
                                ? 'var(--ok)'
                                : opt.suitability === 'RECOMMENDED'
                                  ? 'var(--cobalt)'
                                  : 'var(--accent)',
                            borderColor:
                              opt.suitability === 'OPTIMAL'
                                ? 'var(--ok)'
                                : opt.suitability === 'RECOMMENDED'
                                  ? 'var(--cobalt)'
                                  : 'var(--accent)',
                            background: 'transparent',
                          }}
                        >
                          {opt.suitability}
                        </span>
                        <span className="mono" style={{ fontSize: 13, fontWeight: 700 }}>
                          {opt.effectiveness_pct.toFixed(0)}% Eff.
                        </span>
                      </div>
                      <div style={{ fontWeight: 700, fontSize: 13.5, marginTop: 6, color: 'var(--ink)' }}>
                        {opt.agent_name}
                      </div>
                      <p className="k" style={{ fontSize: 12, marginTop: 6, lineHeight: 1.45, color: 'var(--ink)' }}>
                        {opt.mechanism_and_tradeoff}
                      </p>
                      <div className="k mono" style={{ fontSize: 11, marginTop: 6 }}>
                        Citations: {opt.cited_experiments.join(', ')}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3. Post-Fire Cleanup & Scrubbing Protocol (SAFFIRE VI) */}
              <div className="nx-bay" style={{ marginBottom: 16 }}>
                <h4 style={{ margin: '0 0 8px', fontSize: 14.5 }}>
                  Post-Fire Cabin Scrubbing &amp; ECLSS Recovery Protocol (SAFFIRE-VI S6-1 / S6-2)
                </h4>
                <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--ink)', fontSize: 12.5, lineHeight: 1.55 }}>
                  {res.detection_suppression.post_fire_cleanup_steps.map((step) => (
                    <li key={step} style={{ marginBottom: 4 }}>
                      {step}
                    </li>
                  ))}
                </ul>
              </div>

              {/* 4. Grounded SAME / DAFT / SLICE / SAFFIRE Evidence Rows */}
              {res.detection_suppression.evidence_experiments.length > 0 && (
                <div className="wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Experiment ID</th>
                        <th>Family</th>
                        <th>Material / Aerosol Test</th>
                        <th className="num">CO (ppm)</th>
                        <th>Outcome</th>
                        <th>Detection / Suppression Insight</th>
                      </tr>
                    </thead>
                    <tbody>
                      {res.detection_suppression.evidence_experiments.map((ev) => (
                        <tr key={ev.experiment_id}>
                          <td className="mono">{ev.experiment_id}</td>
                          <td style={{ whiteSpace: 'normal' }}>{ev.dataset_family}</td>
                          <td style={{ whiteSpace: 'normal', maxWidth: 210 }}>{ev.fuel_material}</td>
                          <td className="num">{ev.co_ppm ?? '—'}</td>
                          <td style={{ whiteSpace: 'normal', maxWidth: 160 }}>{ev.extinction_outcome}</td>
                          <td style={{ fontSize: 12, whiteSpace: 'normal', minWidth: 220, fontFamily: 'var(--f-ui)' }}>
                            {ev.key_insight}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          )}

          <section className="nx-card" style={{ marginBottom: 22 }}>
            <h3>5 Closest Historical NASA/JAXA Experiments in (O₂, Pressure, Airflow, Material) Space</h3>
            <div className="wrap" style={{ marginTop: 12 }}>
              <table>
                <thead>
                  <tr>
                    <th>Experiment ID</th>
                    <th>Family</th>
                    <th>Fuel / Material</th>
                    <th className="num">O₂ (%)</th>
                    <th className="num">Pressure (kPa)</th>
                    <th className="num">Airflow (cm/s)</th>
                    <th className="num">Burn Rate (mm/s)</th>
                    <th>Outcome</th>
                    <th className="num">Distance</th>
                  </tr>
                </thead>
                <tbody>
                  {res.nearest_experiments.map((ne) => (
                    <tr key={ne.experiment_id}>
                      <td>
                        <a href={ne.source_url} target="_blank" rel="noreferrer" className="link-btn">
                          {ne.experiment_id}
                        </a>
                      </td>
                      <td style={{ whiteSpace: 'normal', maxWidth: 130 }}>{ne.dataset_family}</td>
                      <td style={{ whiteSpace: 'normal', maxWidth: 190 }}>{ne.fuel_material}</td>
                      <td className="num">{ne.oxygen_pct ?? '—'}</td>
                      <td className="num">{ne.pressure_kpa ?? '—'}</td>
                      <td className="num">{ne.airflow_velocity_cms ?? '—'}</td>
                      <td className="num">{ne.burning_rate_mms ?? '—'}</td>
                      <td style={{ whiteSpace: 'normal', maxWidth: 150 }}>{ne.extinction_outcome}</td>
                      <td className="num">{ne.distance.toFixed(3)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="nx-card">
            <div
              className="row between"
              style={{
                gap: 12,
                marginBottom: dossier ? 16 : 0,
              }}
            >
              <div>
                <h3 style={{ margin: 0, fontSize: 18, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <IconDocument size={16} />
                  <span>Exportable Mission Fire-Safety Dossier (PDF Certificate &amp; Markdown Report)</span>
                </h3>
                <p className="k" style={{ margin: '6px 0 0' }}>
                  NASA-STD-6001 deliverable: compiles coupled physics diagnostics, 90% ensemble intervals, 2D MOC curve,
                  SAME/SLICE specs, and cited experiment IDs.
                </p>
              </div>
              <div className="nx-actions">
                <button
                  type="button"
                  className="nx-btn"
                  disabled={dossierLoading}
                  onClick={() => void handlePrintPdfDossier()}
                >
                  <IconPrinter size={15} />
                  <span>Export / Print PDF Certificate</span>
                </button>
                <button
                  type="button"
                  className="nx-btn ghost"
                  disabled={dossierLoading}
                  onClick={() => void handleDownloadMarkdown()}
                >
                  <IconDownload size={15} />
                  <span>Download Markdown (.md)</span>
                </button>
                <button
                  type="button"
                  className="nx-btn ghost"
                  disabled={dossierLoading}
                  onClick={() => void fetchDossier()}
                >
                  <IconEye size={15} />
                  <span>{dossierLoading ? 'Compiling…' : 'Preview Dossier'}</span>
                </button>
              </div>
            </div>

            {dossier && (
              <div className="nx-bay">
                <div className="row between" style={{ marginBottom: 10 }}>
                  <div>
                    <span className="tag d mono" style={{ marginRight: 8 }}>
                      {dossier.dossier_id}
                    </span>
                    <span
                      className="tag mono"
                      style={{
                        color: dossier.certification_status.startsWith('PASS')
                          ? 'var(--ok)'
                          : dossier.certification_status.startsWith('CONDITIONAL')
                            ? 'var(--st-warn)'
                            : 'var(--st-err)',
                        borderColor: dossier.certification_status.startsWith('PASS')
                          ? 'var(--ok)'
                          : dossier.certification_status.startsWith('CONDITIONAL')
                            ? 'var(--st-warn)'
                            : 'var(--st-err)',
                        background: 'transparent',
                      }}
                    >
                      {dossier.certification_status}
                    </span>
                  </div>
                  <button type="button" className="ib" onClick={() => void handleCopyMarkdown()}>
                    {copiedMd ? 'Copied Markdown' : 'Copy Markdown to Clipboard'}
                  </button>
                </div>
                <pre
                  style={{
                    margin: 0,
                    padding: 14,
                    borderRadius: 2,
                    background: 'var(--bg)',
                    border: '1px solid var(--line)',
                    color: 'var(--ink)',
                    fontSize: 12,
                    lineHeight: 1.5,
                    maxHeight: 380,
                    overflow: 'auto',
                    whiteSpace: 'pre-wrap',
                  }}
                >
                  {dossier.markdown_report}
                </pre>
              </div>
            )}
          </section>
        </>
      )}
    </main>
  );
}
