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
  infraclavicular: {
    orientLeft: 'Cephalad',
    orientRight: 'Caudad',
    probeCaption: 'Transducer parasagittal medial prosesus korakoid, inferior klavikula.',
    needle: { x1: 6, y1: 16, x2: 46, y2: 58 },
    laSpread: { cx: 48, cy: 52, rx: 14, ry: 12 },
    nerves: [
      { cx: 36, cy: 48, r: 4.5, label: 'Lat. Cord', lx: 12, ly: 48 },
      { cx: 46, cy: 61, r: 4.5, label: 'Post. Cord', lx: 22, ly: 69 },
      { cx: 56, cy: 53, r: 4.5, label: 'Med. Cord', lx: 63, ly: 55 },
    ],
    landmarks: [
      { x: 48, y: 49, label: 'AA', color: '#f87171' },
      { x: 52, y: 22, label: 'Pec. Major', color: '#e5e7eb' },
      { x: 52, y: 36, label: 'Pec. Minor', color: '#e5e7eb' },
    ],
  },
  axillary: {
    orientLeft: 'Lateral',
    orientRight: 'Medial',
    probeCaption: 'Transducer short-axis di aspek medial lengan atas proksimal (tekanan ringan).',
    needle: { x1: 6, y1: 18, x2: 46, y2: 42 },
    laSpread: { cx: 49, cy: 40, rx: 16, ry: 14 },
    nerves: [
      { cx: 42, cy: 28, r: 4.5, label: 'Median', lx: 24, ly: 24 },
      { cx: 58, cy: 32, r: 4.5, label: 'Ulnar', lx: 65, ly: 32 },
      { cx: 56, cy: 47, r: 4.5, label: 'Radial', lx: 63, ly: 49 },
      { cx: 28, cy: 46, r: 4.5, label: 'MC N.', lx: 12, ly: 54 },
    ],
    landmarks: [
      { x: 46, y: 39, label: 'AA', color: '#f87171' },
      { x: 18, y: 28, label: 'Coracobrach.', color: '#e5e7eb' },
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
  'fascia-iliaca': {
    orientLeft: 'Lateral',
    orientRight: 'Medial',
    probeCaption: 'Transducer transversal di lipat paha lateral dari arteri femoralis.',
    needle: { x1: 6, y1: 16, x2: 48, y2: 34 },
    laSpread: { cx: 48, cy: 34, rx: 18, ry: 6 },
    nerves: [
      { cx: 52, cy: 35, r: 5.5, label: 'Sub-Fascia Iliaca', lx: 28, ly: 48 },
    ],
    landmarks: [
      { x: 24, y: 24, label: 'Fascia Iliaca', color: '#e5e7eb' },
      { x: 48, y: 60, label: 'Iliacus', color: '#e5e7eb' },
      { x: 82, y: 34, label: 'FA', color: '#f87171' },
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
  'sciatic-anterior': {
    orientLeft: 'Lateral',
    orientRight: 'Medial',
    probeCaption: 'Transducer curvilinear di paha anteromedial proksimal (pendekatan supine).',
    needle: { x1: 68, y1: 10, x2: 56, y2: 54 },
    laSpread: { cx: 52, cy: 56, rx: 13, ry: 8 },
    nerves: [
      { cx: 52, cy: 56, r: 6, label: 'Sciatic N.', lx: 22, ly: 62 },
    ],
    landmarks: [
      { x: 18, y: 42, label: 'Femur', color: '#e5e7eb' },
      { x: 54, y: 32, label: 'Adductor M.', color: '#e5e7eb' },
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
  'pecs-ii': {
    orientLeft: 'Medial',
    orientRight: 'Lateral',
    probeCaption: 'Transducer oblik di bawah klavikula sepertiga lateral (iga 3–4).',
    needle: { x1: 6, y1: 18, x2: 66, y2: 46 },
    laSpread: { cx: 66, cy: 46, rx: 16, ry: 7 },
    nerves: [
      { cx: 66, cy: 46, r: 5.5, label: 'Pecs I/II Plane', lx: 46, ly: 58 },
    ],
    landmarks: [
      { x: 64, y: 20, label: 'Pec. Major', color: '#e5e7eb' },
      { x: 72, y: 34, label: 'Pec. Minor', color: '#e5e7eb' },
      { x: 32, y: 44, label: 'AA', color: '#f87171' },
    ],
  },
  'serratus-plane': {
    orientLeft: 'Superior',
    orientRight: 'Inferior',
    probeCaption: 'Transducer mid-axillary line di atas iga 4–5.',
    needle: { x1: 12, y1: 22, x2: 56, y2: 46 },
    laSpread: { cx: 54, cy: 46, rx: 16, ry: 7 },
    nerves: [
      { cx: 54, cy: 46, r: 5.5, label: 'SAP Plane', lx: 42, ly: 58 },
    ],
    landmarks: [
      { x: 66, y: 24, label: 'Lat. Dorsi', color: '#e5e7eb' },
      { x: 66, y: 36, label: 'Serratus Ant.', color: '#e5e7eb' },
      { x: 38, y: 58, label: '4th/5th Rib', color: '#e5e7eb' },
    ],
  },
  'tap-block': {
    orientLeft: 'Posterior',
    orientRight: 'Lateral',
    probeCaption: 'Transducer transversal di mid-axillary line antara arcus costae & crista iliaca.',
    needle: { x1: 92, y1: 18, x2: 72, y2: 36 },
    laSpread: { cx: 70, cy: 36, rx: 14, ry: 6 },
    nerves: [
      { cx: 70, cy: 36, r: 5, label: 'TAP Plane (T10–L1)', lx: 48, ly: 48 },
    ],
    landmarks: [
      { x: 74, y: 20, label: 'Ext. Oblique', color: '#e5e7eb' },
      { x: 86, y: 30, label: 'Int. Oblique', color: '#e5e7eb' },
      { x: 78, y: 40, label: 'Transv. Abd.', color: '#e5e7eb' },
    ],
  },
  'rectus-sheath': {
    orientLeft: 'Lateral',
    orientRight: 'Medial',
    probeCaption: 'Transducer transversal lateral umbilikus di atas otot rectus abdominis.',
    needle: { x1: 12, y1: 16, x2: 52, y2: 44 },
    laSpread: { cx: 54, cy: 44, rx: 16, ry: 6 },
    nerves: [
      { cx: 54, cy: 44, r: 5, label: 'Post. Rectus Sheath', lx: 34, ly: 56 },
    ],
    landmarks: [
      { x: 54, y: 24, label: 'Rectus Abd.', color: '#e5e7eb' },
      { x: 54, y: 60, label: 'Peritoneum', color: '#fb7185' },
    ],
  },
  'quadratus-lumborum': {
    orientLeft: 'Posterior',
    orientRight: 'Lateral',
    probeCaption: 'Transducer curvilinear di atas crista iliaca (tanda Shamrock).',
    needle: { x1: 14, y1: 18, x2: 36, y2: 42 },
    laSpread: { cx: 38, cy: 40, rx: 13, ry: 7 },
    nerves: [
      { cx: 36, cy: 42, r: 5.5, label: 'QL Plane (T4–L1)', lx: 18, ly: 54 },
    ],
    landmarks: [
      { x: 26, y: 34, label: 'QL', color: '#e5e7eb' },
      { x: 52, y: 48, label: 'Psoas Major', color: '#e5e7eb' },
      { x: 14, y: 48, label: 'Erector Spinae', color: '#e5e7eb' },
    ],
  },
  paravertebral: {
    orientLeft: 'Cephalad',
    orientRight: 'Caudad',
    probeCaption: 'Transducer parasagittal/transversal 2.5 cm lateral prosesus spinosus.',
    needle: { x1: 88, y1: 18, x2: 52, y2: 48 },
    laSpread: { cx: 52, cy: 48, rx: 14, ry: 8 },
    nerves: [
      { cx: 52, cy: 48, r: 6, label: 'PV Space', lx: 38, ly: 60 },
    ],
    landmarks: [
      { x: 24, y: 36, label: 'Transv. Proc.', color: '#e5e7eb' },
      { x: 52, y: 32, label: 'SCTL', color: '#e5e7eb' },
      { x: 74, y: 58, label: 'Pleura', color: '#fb7185' },
    ],
  },
  obturator: {
    orientLeft: 'Medial',
    orientRight: 'Lateral',
    probeCaption: 'Transducer transversal di lipat paha medial dari vena femoralis.',
    needle: { x1: 8, y1: 14, x2: 48, y2: 42 },
    laSpread: { cx: 48, cy: 48, rx: 14, ry: 12 },
    nerves: [
      { cx: 48, cy: 36, r: 4.5, label: 'Ant. Branch', lx: 56, ly: 36 },
      { cx: 48, cy: 60, r: 4.5, label: 'Post. Branch', lx: 56, ly: 62 },
    ],
    landmarks: [
      { x: 52, y: 22, label: 'ALM', color: '#e5e7eb' },
      { x: 52, y: 48, label: 'ABM', color: '#e5e7eb' },
      { x: 52, y: 68, label: 'AMM', color: '#e5e7eb' },
    ],
  },
  lfcn: {
    orientLeft: 'Lateral',
    orientRight: 'Medial',
    probeCaption: 'Transducer transversal inferior-medial dari SIAS (kedalaman 0.5–1 cm).',
    needle: { x1: 10, y1: 14, x2: 48, y2: 24 },
    laSpread: { cx: 48, cy: 24, rx: 12, ry: 6 },
    nerves: [
      { cx: 48, cy: 24, r: 4.5, label: 'LFCN', lx: 56, ly: 24 },
    ],
    landmarks: [
      { x: 24, y: 36, label: 'TFLM', color: '#e5e7eb' },
      { x: 74, y: 36, label: 'Sartorius', color: '#e5e7eb' },
    ],
  },
  'ankle-block': {
    orientLeft: 'Lateral',
    orientRight: 'Medial',
    probeCaption: 'Transducer di pergelangan kaki: target DPN di atas tibia & TN di belakang PTA.',
    needle: { x1: 16, y1: 18, x2: 42, y2: 34 },
    laSpread: { cx: 44, cy: 34, rx: 12, ry: 7 },
    nerves: [
      { cx: 44, cy: 34, r: 5, label: 'DPN', lx: 52, ly: 32 },
    ],
    landmarks: [
      { x: 44, y: 46, label: 'ATA', color: '#f87171' },
      { x: 44, y: 62, label: 'Tibia', color: '#e5e7eb' },
      { x: 22, y: 26, label: 'EDL', color: '#e5e7eb' },
      { x: 58, y: 22, label: 'EHL', color: '#e5e7eb' },
    ],
  },
  spinal: {
    orientLeft: 'Cephalad',
    orientRight: 'Caudad',
    probeCaption: 'Curvilinear paramedian sagittal oblique di L3–L4 / L4–L5 (sawtooth sign).',
    needle: { x1: 56, y1: 14, x2: 52, y2: 52 },
    laSpread: { cx: 52, cy: 52, rx: 10, ry: 7 },
    nerves: [
      { cx: 52, cy: 52, r: 5, label: 'Intrathecal / Post. Complex', lx: 24, ly: 64 },
    ],
    landmarks: [
      { x: 34, y: 40, label: 'Lamina', color: '#e5e7eb' },
      { x: 70, y: 40, label: 'Lamina', color: '#e5e7eb' },
    ],
  },
  epidural: {
    orientLeft: 'Cephalad',
    orientRight: 'Caudad',
    probeCaption: 'Tandai midline, interspace, & kedalaman ligamentum flavum sebelum tusukan Tuohy.',
    needle: { x1: 72, y1: 16, x2: 48, y2: 52 },
    laSpread: { cx: 48, cy: 50, rx: 12, ry: 7 },
    nerves: [
      { cx: 48, cy: 50, r: 5, label: 'Epidural Space', lx: 22, ly: 62 },
    ],
    landmarks: [
      { x: 34, y: 38, label: 'Lig. Flavum', color: '#e5e7eb' },
      { x: 64, y: 60, label: 'Post. Complex', color: '#e5e7eb' },
    ],
  },
};

export function BlockVisuals({ blockId }: BlockVisualsProps) {
  const [mode, setMode] = useState<VisualMode>('usg');
  const [showNeedle, setShowNeedle] = useState(true);
  const [showLa, setShowLa] = useState(true);
  const [showNerve, setShowNerve] = useState(true);
  const [hiddenLandmarks, setHiddenLandmarks] = useState<string[]>([]);

  const cfg = OVERLAY_BY_BLOCK[blockId];
  const allLandmarksOn = cfg.landmarks.every((lm) => !hiddenLandmarks.includes(lm.label));
  const allOn = showNeedle && showLa && showNerve && allLandmarksOn;

  const toggleAll = () => {
    const next = !allOn;
    setShowNeedle(next);
    setShowLa(next);
    setShowNerve(next);
    setHiddenLandmarks(next ? [] : cfg.landmarks.map((l) => l.label));
  };

  const toggleLandmark = (label: string) => {
    setHiddenLandmarks((prev) =>
      prev.includes(label) ? prev.filter((l) => l !== label) : [...prev, label],
    );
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

              {cfg.landmarks
                .filter((lm) => !hiddenLandmarks.includes(lm.label))
                .map((lm) => (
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

          <div className="overlay-controls" role="group" aria-label="Pilih layer struktur USG">
            <button
              type="button"
              onClick={toggleAll}
              className={`layer-btn ${allOn ? 'is-active' : ''}`}
            >
              {allOn ? 'Hide All' : 'Show All'}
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
            {cfg.landmarks.map((lm) => {
              const active = !hiddenLandmarks.includes(lm.label);
              return (
                <button
                  key={lm.label}
                  type="button"
                  onClick={() => toggleLandmark(lm.label)}
                  className={`layer-btn ${active ? 'is-active' : ''}`}
                >
                  <span
                    className="layer-dot"
                    style={{ backgroundColor: active ? lm.color : '#6b7280' }}
                    aria-hidden="true"
                  />
                  {lm.label}
                </button>
              );
            })}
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
