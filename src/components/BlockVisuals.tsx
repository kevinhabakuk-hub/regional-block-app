import { useState } from 'react';
import type { RegionalBlockId } from '../data/clinicalData';

interface BlockVisualsProps {
  blockId: RegionalBlockId;
}

type VisualMode = 'usg' | 'probe';

interface OverlayConfig {
  orientLeft: string;
  orientRight: string;
  probeCaption: string;
  needle: { x1: number; y1: number; x2: number; y2: number };
  laSpread: { cx: number; cy: number; rx: number; ry: number };
  nerves: Array<{ cx: number; cy: number; r: number; label: string; lx: number; ly: number }>;
  landmarks: Array<{ x: number; y: number; label: string; color: string }>;
}

const OVERLAY_BY_BLOCK: Record<RegionalBlockId, OverlayConfig> = {
  interscalene: {
    orientLeft: 'Ant.med.',
    orientRight: 'Post.lat.',
    probeCaption: 'Transducer 3–4 cm sup. ke klavikula, in-plane dari posterior-lateral.',
    needle: { x1: 96, y1: 22, x2: 53, y2: 46 },
    laSpread: { cx: 49, cy: 46, rx: 11, ry: 17 },
    nerves: [
      { cx: 48, cy: 33, r: 4.5, label: 'C5', lx: 56, ly: 34 },
      { cx: 48, cy: 45, r: 4.5, label: 'C6', lx: 56, ly: 46 },
      { cx: 48, cy: 57, r: 4.5, label: 'C7', lx: 56, ly: 58 },
    ],
    landmarks: [
      { x: 24, y: 52, label: 'ASM', color: '#f87171' },
      { x: 74, y: 52, label: 'MSM', color: '#f87171' },
      { x: 76, y: 18, label: 'SCM', color: '#e5e7eb' },
    ],
  },
  supraclavicular: {
    orientLeft: 'Post.lat.',
    orientRight: 'Ant.med.',
    probeCaption: 'Transducer di fossa supraclavicular (aim caudad) di atas mid-clavicle.',
    needle: { x1: 4, y1: 22, x2: 47, y2: 56 },
    laSpread: { cx: 45, cy: 43, rx: 12, ry: 14 },
    nerves: [
      { cx: 45, cy: 41, r: 9, label: 'Brachial Plexus', lx: 22, ly: 25 },
    ],
    landmarks: [
      { x: 63, y: 56, label: 'SA', color: '#f87171' },
      { x: 38, y: 74, label: '1st Rib', color: '#e5e7eb' },
      { x: 82, y: 76, label: 'Pleura', color: '#fb7185' },
    ],
  },
  femoral: {
    orientLeft: 'Lateral',
    orientRight: 'Medial',
    probeCaption: 'Transducer transversal di femoral crease, in-plane dari lateral.',
    needle: { x1: 4, y1: 30, x2: 42, y2: 48 },
    laSpread: { cx: 42, cy: 48, rx: 11, ry: 8 },
    nerves: [
      { cx: 43, cy: 48, r: 6.5, label: 'Femoral N.', lx: 22, ly: 63 },
    ],
    landmarks: [
      { x: 68, y: 32, label: 'FA', color: '#f87171' },
      { x: 18, y: 20, label: 'Fascia Iliaca', color: '#e5e7eb' },
      { x: 66, y: 76, label: 'Iliopsoas', color: '#e5e7eb' },
    ],
  },
  'adductor-canal': {
    orientLeft: 'Lateral',
    orientRight: 'Medial',
    probeCaption: 'Transducer di anteromedial mid-distal thigh, target lateral dari FA.',
    needle: { x1: 4, y1: 22, x2: 39, y2: 48 },
    laSpread: { cx: 40, cy: 49, rx: 9, ry: 8 },
    nerves: [
      { cx: 38, cy: 48, r: 4.5, label: 'Saphenous N.', lx: 14, ly: 63 },
    ],
    landmarks: [
      { x: 52, y: 52, label: 'FA', color: '#f87171' },
      { x: 52, y: 72, label: 'FV', color: '#60a5fa' },
      { x: 50, y: 18, label: 'Sartorius', color: '#e5e7eb' },
    ],
  },
  'popliteal-sciatic': {
    orientLeft: 'Lateral',
    orientRight: 'Medial',
    probeCaption: 'Transducer di fossa poplitea, target di dalam common epineural sheath.',
    needle: { x1: 4, y1: 24, x2: 47, y2: 36 },
    laSpread: { cx: 48, cy: 36, rx: 11, ry: 8 },
    nerves: [
      { cx: 48, cy: 36, r: 7, label: 'Sciatic (CPN/TN)', lx: 56, ly: 24 },
    ],
    landmarks: [
      { x: 52, y: 58, label: 'PA / PV', color: '#f87171' },
      { x: 18, y: 42, label: 'BFM', color: '#e5e7eb' },
      { x: 82, y: 42, label: 'SM/ST', color: '#e5e7eb' },
    ],
  },
};

export function BlockVisuals({ blockId }: BlockVisualsProps) {
  const [mode, setMode] = useState<VisualMode>('usg');
  const [showNeedle, setShowNeedle] = useState(true);
  const [showLa, setShowLa] = useState(true);
  const [showNerve, setShowNerve] = useState(true);
  const [showLandmarks, setShowLandmarks] = useState(true);

  const cfg = OVERLAY_BY_BLOCK[blockId];
  const allOn = showNeedle && showLa && showNerve && showLandmarks;

  const toggleAll = () => {
    const next = !allOn;
    setShowNeedle(next);
    setShowLa(next);
    setShowNerve(next);
    setShowLandmarks(next);
  };

  return (
    <div className="atlas-viewer">
      <div className="atlas-tabs" role="tablist" aria-label="Mode visualisasi blok">
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'usg'}
          onClick={() => setMode('usg')}
          className={`atlas-tab ${mode === 'usg' ? 'is-active' : ''}`}
        >
          Sonoanatomy (USG)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'probe'}
          onClick={() => setMode('probe')}
          className={`atlas-tab ${mode === 'probe' ? 'is-active' : ''}`}
        >
          Posisi Probe
        </button>
      </div>

      {mode === 'usg' ? (
        <>
          <div className="usg-stage">
            <img
              src={`./images/${blockId}-usg.png`}
              alt={`Gambaran USG ${blockId}`}
              className="usg-img"
            />
            <span className="usg-orient usg-orient-left">{cfg.orientLeft}</span>
            <span className="usg-orient usg-orient-right">{cfg.orientRight}</span>

            <svg
              viewBox="0 0 100 72"
              preserveAspectRatio="none"
              className="usg-overlay"
              aria-hidden="true"
            >
              {showLa && (
                <ellipse
                  cx={cfg.laSpread.cx}
                  cy={cfg.laSpread.cy}
                  rx={cfg.laSpread.rx}
                  ry={cfg.laSpread.ry}
                  fill="rgba(56, 189, 248, 0.34)"
                  stroke="#38bdf8"
                  strokeWidth="0.6"
                  strokeDasharray="1.5 1"
                />
              )}

              {showNeedle && (
                <line
                  x1={cfg.needle.x1}
                  y1={cfg.needle.y1}
                  x2={cfg.needle.x2}
                  y2={cfg.needle.y2}
                  stroke="#34d399"
                  strokeWidth="0.9"
                  strokeDasharray="2 1"
                />
              )}

              {showNerve &&
                cfg.nerves.map((n) => (
                  <g key={n.label}>
                    <circle
                      cx={n.cx}
                      cy={n.cy}
                      r={n.r}
                      fill="rgba(250, 204, 21, 0.16)"
                      stroke="#facc15"
                      strokeWidth="0.8"
                    />
                    <text
                      x={n.lx}
                      y={n.ly}
                      fontSize="3.8"
                      fontWeight="700"
                      fill="#facc15"
                      fontFamily="monospace"
                    >
                      {n.label}
                    </text>
                  </g>
                ))}

              {showLandmarks &&
                cfg.landmarks.map((lm) => (
                  <text
                    key={lm.label}
                    x={lm.x}
                    y={lm.y}
                    fontSize="3.8"
                    fontWeight="700"
                    fill={lm.color}
                    fontFamily="monospace"
                    textAnchor="middle"
                  >
                    {lm.label}
                  </text>
                ))}
            </svg>
          </div>

          <div className="overlay-controls" role="group" aria-label="Toggle layer sonoanatomy">
            <button
              type="button"
              onClick={toggleAll}
              className={`layer-btn ${allOn ? 'is-active' : ''}`}
            >
              Show All
            </button>
            <button
              type="button"
              onClick={() => setShowNerve((v) => !v)}
              className={`layer-btn ${showNerve ? 'is-nerve' : ''}`}
            >
              Target Nerve
            </button>
            <button
              type="button"
              onClick={() => setShowNeedle((v) => !v)}
              className={`layer-btn ${showNeedle ? 'is-needle' : ''}`}
            >
              Needle Path
            </button>
            <button
              type="button"
              onClick={() => setShowLa((v) => !v)}
              className={`layer-btn ${showLa ? 'is-la' : ''}`}
            >
              LA Spread
            </button>
            <button
              type="button"
              onClick={() => setShowLandmarks((v) => !v)}
              className={`layer-btn ${showLandmarks ? 'is-active' : ''}`}
            >
              Landmarks
            </button>
          </div>
        </>
      ) : (
        <figure className="probe-stage">
          <img
            src={`./images/${blockId}-probe.png`}
            alt={`Foto posisi probe ${blockId}`}
            className="probe-img"
          />
          <figcaption className="probe-caption">{cfg.probeCaption}</figcaption>
        </figure>
      )}
    </div>
  );
}
