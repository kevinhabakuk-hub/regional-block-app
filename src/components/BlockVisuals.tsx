import { useState } from 'react';
import type { RegionalBlockId } from '../data/clinicalData';

interface BlockVisualsProps {
  blockId: RegionalBlockId;
}

type VisualMode = 'usg' | 'probe';

interface NerveTarget {
  cx: number;
  cy: number;
  r: number;
  label: string;
  fullName: string;
  lx: number;
  ly: number;
}

interface LandmarkItem {
  x: number;
  y: number;
  label: string;
  fullName: string;
  color: string;
}

interface OverlayConfig {
  orientLeft: string;
  orientRight: string;
  probeCaption: string;
  needle: { x1: number; y1: number; x2: number; y2: number };
  laSpread: { cx: number; cy: number; rx: number; ry: number };
  nerves: NerveTarget[];
  landmarks: LandmarkItem[];
}

const OVERLAY_BY_BLOCK: Record<RegionalBlockId, OverlayConfig> = {
  interscalene: {
    orientLeft: 'Ant.med. (Anteromedial)',
    orientRight: 'Post.lat. (Posterolateral)',
    probeCaption: 'Transducer 3–4 cm superior ke klavikula, in-plane dari posterolateral.',
    needle: { x1: 96, y1: 22, x2: 53, y2: 46 },
    laSpread: { cx: 49, cy: 46, rx: 11, ry: 17 },
    nerves: [
      { cx: 48, cy: 33, r: 4.5, label: 'C5', fullName: 'C5 Nerve Root / Superior Trunk', lx: 56, ly: 34 },
      { cx: 48, cy: 45, r: 4.5, label: 'C6', fullName: 'C6 Nerve Root', lx: 56, ly: 46 },
      { cx: 48, cy: 57, r: 4.5, label: 'C7', fullName: 'C7 Nerve Root / Middle Trunk', lx: 56, ly: 58 },
    ],
    landmarks: [
      { x: 24, y: 52, label: 'ASM', fullName: 'Anterior Scalene Muscle', color: '#f87171' },
      { x: 74, y: 52, label: 'MSM', fullName: 'Middle Scalene Muscle', color: '#f87171' },
      { x: 76, y: 18, label: 'SCM', fullName: 'Sternocleidomastoid Muscle', color: '#e5e7eb' },
    ],
  },
  supraclavicular: {
    orientLeft: 'Post.lat. (Posterolateral)',
    orientRight: 'Ant.med. (Anteromedial)',
    probeCaption: 'Transducer di fossa supraclavicular (aim caudad) di atas mid-clavicle.',
    needle: { x1: 4, y1: 22, x2: 47, y2: 56 },
    laSpread: { cx: 45, cy: 43, rx: 12, ry: 14 },
    nerves: [
      { cx: 45, cy: 41, r: 9, label: 'BP', fullName: 'Brachial Plexus (Corner Pocket)', lx: 28, ly: 25 },
    ],
    landmarks: [
      { x: 63, y: 56, label: 'SA', fullName: 'Subclavian Artery', color: '#f87171' },
      { x: 38, y: 74, label: '1st Rib', fullName: 'First Rib (Backstop)', color: '#e5e7eb' },
      { x: 82, y: 76, label: 'Pleura', fullName: 'Parietal Pleura (Avoid)', color: '#fb7185' },
    ],
  },
  infraclavicular: {
    orientLeft: 'Cephalad (Kranial)',
    orientRight: 'Caudad (Kaudal)',
    probeCaption: 'Transducer parasagittal medial prosesus korakoid, inferior klavikula.',
    needle: { x1: 6, y1: 16, x2: 46, y2: 58 },
    laSpread: { cx: 48, cy: 52, rx: 14, ry: 12 },
    nerves: [
      { cx: 36, cy: 48, r: 4.5, label: 'Lat. Cord', fullName: 'Lateral Cord (9 o’clock)', lx: 12, ly: 48 },
      { cx: 46, cy: 61, r: 4.5, label: 'Post. Cord', fullName: 'Posterior Cord (7 o’clock)', lx: 22, ly: 69 },
      { cx: 56, cy: 53, r: 4.5, label: 'Med. Cord', fullName: 'Medial Cord (5 o’clock)', lx: 63, ly: 55 },
    ],
    landmarks: [
      { x: 48, y: 49, label: 'AA', fullName: 'Axillary Artery', color: '#f87171' },
      { x: 52, y: 22, label: 'PM', fullName: 'Pectoralis Major Muscle', color: '#e5e7eb' },
      { x: 52, y: 36, label: 'Pm', fullName: 'Pectoralis Minor Muscle', color: '#e5e7eb' },
    ],
  },
  axillary: {
    orientLeft: 'Lateral',
    orientRight: 'Medial',
    probeCaption: 'Transducer short-axis di aspek medial lengan atas proksimal (tekanan ringan).',
    needle: { x1: 6, y1: 18, x2: 46, y2: 42 },
    laSpread: { cx: 49, cy: 40, rx: 16, ry: 14 },
    nerves: [
      { cx: 42, cy: 28, r: 4.5, label: 'Median', fullName: 'Median Nerve', lx: 24, ly: 24 },
      { cx: 58, cy: 32, r: 4.5, label: 'Ulnar', fullName: 'Ulnar Nerve', lx: 65, ly: 32 },
      { cx: 56, cy: 47, r: 4.5, label: 'Radial', fullName: 'Radial Nerve', lx: 63, ly: 49 },
      { cx: 28, cy: 46, r: 4.5, label: 'MCN', fullName: 'Musculocutaneous Nerve', lx: 12, ly: 54 },
    ],
    landmarks: [
      { x: 46, y: 39, label: 'AA', fullName: 'Axillary Artery', color: '#f87171' },
      { x: 18, y: 28, label: 'CBM', fullName: 'Coracobrachialis Muscle', color: '#e5e7eb' },
    ],
  },
  femoral: {
    orientLeft: 'Lateral',
    orientRight: 'Medial',
    probeCaption: 'Transducer transversal di femoral crease, in-plane dari lateral.',
    needle: { x1: 4, y1: 30, x2: 42, y2: 48 },
    laSpread: { cx: 42, cy: 48, rx: 11, ry: 8 },
    nerves: [
      { cx: 43, cy: 48, r: 6.5, label: 'FN', fullName: 'Femoral Nerve', lx: 28, ly: 63 },
    ],
    landmarks: [
      { x: 68, y: 32, label: 'FA', fullName: 'Femoral Artery', color: '#f87171' },
      { x: 18, y: 20, label: 'FI', fullName: 'Fascia Iliaca', color: '#e5e7eb' },
      { x: 66, y: 76, label: 'IPM', fullName: 'Iliopsoas Muscle', color: '#e5e7eb' },
    ],
  },
  'fascia-iliaca': {
    orientLeft: 'Lateral',
    orientRight: 'Medial',
    probeCaption: 'Transducer transversal di lipat paha lateral dari arteri femoralis.',
    needle: { x1: 6, y1: 16, x2: 48, y2: 34 },
    laSpread: { cx: 48, cy: 34, rx: 18, ry: 6 },
    nerves: [
      { cx: 52, cy: 35, r: 5.5, label: 'SFI', fullName: 'Sub-Fascia Iliaca Compartment', lx: 34, ly: 48 },
    ],
    landmarks: [
      { x: 24, y: 24, label: 'FI', fullName: 'Fascia Iliaca', color: '#e5e7eb' },
      { x: 48, y: 60, label: 'IM', fullName: 'Iliacus Muscle', color: '#e5e7eb' },
      { x: 82, y: 34, label: 'FA', fullName: 'Femoral Artery', color: '#f87171' },
    ],
  },
  'adductor-canal': {
    orientLeft: 'Lateral',
    orientRight: 'Medial',
    probeCaption: 'Transducer di anteromedial mid-distal thigh, target lateral dari FA.',
    needle: { x1: 4, y1: 22, x2: 39, y2: 48 },
    laSpread: { cx: 40, cy: 49, rx: 9, ry: 8 },
    nerves: [
      { cx: 38, cy: 48, r: 4.5, label: 'SN', fullName: 'Saphenous Nerve', lx: 22, ly: 63 },
    ],
    landmarks: [
      { x: 52, y: 52, label: 'FA', fullName: 'Femoral Artery', color: '#f87171' },
      { x: 52, y: 72, label: 'FV', fullName: 'Femoral Vein', color: '#60a5fa' },
      { x: 50, y: 18, label: 'SM', fullName: 'Sartorius Muscle', color: '#e5e7eb' },
    ],
  },
  obturator: {
    orientLeft: 'Medial',
    orientRight: 'Lateral',
    probeCaption: 'Transducer transversal di lipat paha medial dari vena femoralis.',
    needle: { x1: 8, y1: 14, x2: 48, y2: 42 },
    laSpread: { cx: 48, cy: 48, rx: 14, ry: 12 },
    nerves: [
      { cx: 48, cy: 36, r: 4.5, label: 'Ant. Br.', fullName: 'Anterior Branch Obturator N.', lx: 56, ly: 36 },
      { cx: 48, cy: 60, r: 4.5, label: 'Post. Br.', fullName: 'Posterior Branch Obturator N.', lx: 56, ly: 62 },
    ],
    landmarks: [
      { x: 52, y: 22, label: 'ALM', fullName: 'Adductor Longus Muscle', color: '#e5e7eb' },
      { x: 52, y: 48, label: 'ABM', fullName: 'Adductor Brevis Muscle', color: '#e5e7eb' },
      { x: 52, y: 68, label: 'AMM', fullName: 'Adductor Magnus Muscle', color: '#e5e7eb' },
    ],
  },
  lfcn: {
    orientLeft: 'Lateral',
    orientRight: 'Medial',
    probeCaption: 'Transducer transversal inferior-medial dari SIAS (kedalaman 0.5–1 cm).',
    needle: { x1: 10, y1: 14, x2: 48, y2: 24 },
    laSpread: { cx: 48, cy: 24, rx: 12, ry: 6 },
    nerves: [
      { cx: 48, cy: 24, r: 4.5, label: 'LFCN', fullName: 'Lateral Femoral Cutaneous Nerve', lx: 56, ly: 24 },
    ],
    landmarks: [
      { x: 24, y: 36, label: 'TFLM', fullName: 'Tensor Fasciae Latae Muscle', color: '#e5e7eb' },
      { x: 74, y: 36, label: 'SM', fullName: 'Sartorius Muscle', color: '#e5e7eb' },
    ],
  },
  'sciatic-anterior': {
    orientLeft: 'Lateral',
    orientRight: 'Medial',
    probeCaption: 'Transducer curvilinear di paha anteromedial proksimal (pendekatan supine).',
    needle: { x1: 68, y1: 10, x2: 56, y2: 54 },
    laSpread: { cx: 52, cy: 56, rx: 13, ry: 8 },
    nerves: [
      { cx: 52, cy: 56, r: 6, label: 'ScN', fullName: 'Sciatic Nerve', lx: 28, ly: 62 },
    ],
    landmarks: [
      { x: 18, y: 42, label: 'Femur', fullName: 'Femur / Lesser Trochanter', color: '#e5e7eb' },
      { x: 54, y: 32, label: 'AMM', fullName: 'Adductor Magnus Muscle', color: '#e5e7eb' },
    ],
  },
  'popliteal-sciatic': {
    orientLeft: 'Lateral',
    orientRight: 'Medial',
    probeCaption: 'Transducer di fossa poplitea, target di dalam common epineural sheath.',
    needle: { x1: 4, y1: 24, x2: 47, y2: 36 },
    laSpread: { cx: 48, cy: 36, rx: 11, ry: 8 },
    nerves: [
      { cx: 48, cy: 36, r: 7, label: 'CPN / TN', fullName: 'Common Peroneal & Tibial Nerves', lx: 56, ly: 24 },
    ],
    landmarks: [
      { x: 52, y: 58, label: 'PA / PV', fullName: 'Popliteal Artery & Vein', color: '#f87171' },
      { x: 18, y: 42, label: 'BFM', fullName: 'Biceps Femoris Muscle', color: '#e5e7eb' },
      { x: 82, y: 42, label: 'SM/ST', fullName: 'Semimembranosus / Semitendinosus', color: '#e5e7eb' },
    ],
  },
  'ankle-block': {
    orientLeft: 'Lateral',
    orientRight: 'Medial',
    probeCaption: 'Transducer di pergelangan kaki: target DPN di atas tibia & TN di belakang PTA.',
    needle: { x1: 16, y1: 18, x2: 42, y2: 34 },
    laSpread: { cx: 44, cy: 34, rx: 12, ry: 7 },
    nerves: [
      { cx: 44, cy: 34, r: 5, label: 'DPN', fullName: 'Deep Peroneal Nerve', lx: 52, ly: 32 },
    ],
    landmarks: [
      { x: 44, y: 46, label: 'ATA', fullName: 'Anterior Tibial Artery', color: '#f87171' },
      { x: 44, y: 62, label: 'Tibia', fullName: 'Distal Tibia Cortex', color: '#e5e7eb' },
      { x: 22, y: 26, label: 'EDL', fullName: 'Extensor Digitorum Longus', color: '#e5e7eb' },
      { x: 58, y: 22, label: 'EHL', fullName: 'Extensor Hallucis Longus', color: '#e5e7eb' },
    ],
  },
  'pecs-ii': {
    orientLeft: 'Medial',
    orientRight: 'Lateral',
    probeCaption: 'Transducer oblik di bawah klavikula sepertiga lateral (iga 3–4).',
    needle: { x1: 6, y1: 18, x2: 66, y2: 46 },
    laSpread: { cx: 66, cy: 46, rx: 16, ry: 7 },
    nerves: [
      { cx: 66, cy: 46, r: 5.5, label: 'Pecs I/II', fullName: 'Pectoral Nerves & Intercostobrachial Plane', lx: 48, ly: 58 },
    ],
    landmarks: [
      { x: 64, y: 20, label: 'PM', fullName: 'Pectoralis Major Muscle', color: '#e5e7eb' },
      { x: 72, y: 34, label: 'Pm', fullName: 'Pectoralis Minor Muscle', color: '#e5e7eb' },
      { x: 32, y: 44, label: 'AA', fullName: 'Axillary / Thoracoacromial Artery', color: '#f87171' },
    ],
  },
  'serratus-plane': {
    orientLeft: 'Superior',
    orientRight: 'Inferior',
    probeCaption: 'Transducer mid-axillary line di atas iga 4–5.',
    needle: { x1: 12, y1: 22, x2: 56, y2: 46 },
    laSpread: { cx: 54, cy: 46, rx: 16, ry: 7 },
    nerves: [
      { cx: 54, cy: 46, r: 5.5, label: 'SAP', fullName: 'Serratus Anterior Plane (Lateral Cutaneous Br.)', lx: 42, ly: 58 },
    ],
    landmarks: [
      { x: 66, y: 24, label: 'LD', fullName: 'Latissimus Dorsi Muscle', color: '#e5e7eb' },
      { x: 66, y: 36, label: 'SAM', fullName: 'Serratus Anterior Muscle', color: '#e5e7eb' },
      { x: 38, y: 58, label: 'R4/R5', fullName: '4th & 5th Ribs', color: '#e5e7eb' },
    ],
  },
  'tap-block': {
    orientLeft: 'Lateral',
    orientRight: 'Medial',
    probeCaption: 'Transducer transversal di mid-axillary line antara arcus costae & crista iliaca.',
    needle: { x1: 12, y1: 18, x2: 52, y2: 45 },
    laSpread: { cx: 54, cy: 45, rx: 18, ry: 6 },
    nerves: [
      { cx: 54, cy: 45, r: 5, label: 'TAP', fullName: 'Transversus Abdominis Plane (T10–L1)', lx: 34, ly: 56 },
    ],
    landmarks: [
      { x: 68, y: 22, label: 'EO', fullName: 'External Oblique Muscle', color: '#e5e7eb' },
      { x: 74, y: 36, label: 'IO', fullName: 'Internal Oblique Muscle', color: '#e5e7eb' },
      { x: 78, y: 52, label: 'TA', fullName: 'Transversus Abdominis Muscle', color: '#e5e7eb' },
    ],
  },
  'rectus-sheath': {
    orientLeft: 'Medial',
    orientRight: 'Lateral',
    probeCaption: 'Transducer transversal lateral umbilikus di atas otot rectus abdominis.',
    needle: { x1: 14, y1: 16, x2: 54, y2: 42 },
    laSpread: { cx: 56, cy: 42, rx: 18, ry: 6 },
    nerves: [
      { cx: 56, cy: 42, r: 5, label: 'PRS', fullName: 'Posterior Rectus Sheath Plane', lx: 34, ly: 52 },
    ],
    landmarks: [
      { x: 62, y: 28, label: 'RA', fullName: 'Rectus Abdominis Muscle', color: '#e5e7eb' },
      { x: 62, y: 46, label: 'TA', fullName: 'Transversus Abdominis (Lateral)', color: '#e5e7eb' },
      { x: 54, y: 58, label: 'Peritoneum', fullName: 'Peritoneum (Do Not Breach)', color: '#fb7185' },
    ],
  },
  'quadratus-lumborum': {
    orientLeft: 'Posterior',
    orientRight: 'Lateral',
    probeCaption: 'Transducer curvilinear di atas crista iliaca (tanda Shamrock).',
    needle: { x1: 14, y1: 18, x2: 36, y2: 42 },
    laSpread: { cx: 38, cy: 40, rx: 13, ry: 7 },
    nerves: [
      { cx: 36, cy: 42, r: 5.5, label: 'QL Plane', fullName: 'Quadratus Lumborum Fascial Plane (T4–L1)', lx: 18, ly: 54 },
    ],
    landmarks: [
      { x: 26, y: 34, label: 'QL', fullName: 'Quadratus Lumborum Muscle', color: '#e5e7eb' },
      { x: 52, y: 48, label: 'PM', fullName: 'Psoas Major Muscle', color: '#e5e7eb' },
      { x: 14, y: 48, label: 'ES', fullName: 'Erector Spinae Muscle', color: '#e5e7eb' },
    ],
  },
  paravertebral: {
    orientLeft: 'Cephalad (Kranial)',
    orientRight: 'Caudad (Kaudal)',
    probeCaption: 'Transducer parasagittal/transversal 2.5 cm lateral prosesus spinosus.',
    needle: { x1: 88, y1: 18, x2: 52, y2: 48 },
    laSpread: { cx: 52, cy: 48, rx: 14, ry: 8 },
    nerves: [
      { cx: 52, cy: 48, r: 6, label: 'PVS', fullName: 'Thoracic Paravertebral Space', lx: 42, ly: 60 },
    ],
    landmarks: [
      { x: 24, y: 36, label: 'TP', fullName: 'Transverse Process', color: '#e5e7eb' },
      { x: 52, y: 32, label: 'SCTL', fullName: 'Superior Costotransverse Ligament', color: '#e5e7eb' },
      { x: 74, y: 58, label: 'Pleura', fullName: 'Parietal Pleura (Avoid)', color: '#fb7185' },
    ],
  },
  spinal: {
    orientLeft: 'Cranial (Kranial)',
    orientRight: 'Caudal (Kaudal)',
    probeCaption: 'Curvilinear probe steril paramedian sagittal oblique di L4–L5 (sawtooth sign).',
    needle: { x1: 66, y1: 18, x2: 52, y2: 46 },
    laSpread: { cx: 52, cy: 48, rx: 14, ry: 8 },
    nerves: [
      { cx: 52, cy: 48, r: 6, label: 'IT / PC', fullName: 'Intrathecal Space / Posterior Complex', lx: 34, ly: 60 },
    ],
    landmarks: [
      { x: 32, y: 34, label: 'L4', fullName: 'L4 Lamina (Sawtooth Sign)', color: '#e5e7eb' },
      { x: 68, y: 34, label: 'L5', fullName: 'L5 Lamina (Sawtooth Sign)', color: '#e5e7eb' },
      { x: 36, y: 50, label: 'AC', fullName: 'Anterior Complex (Vertebral Body)', color: '#e5e7eb' },
    ],
  },
  epidural: {
    orientLeft: 'Left (Kiri)',
    orientRight: 'Right (Kanan)',
    probeCaption: 'Curvilinear probe steril transverse midline di celah interlaminar lumbal.',
    needle: { x1: 50, y1: 12, x2: 50, y2: 44 },
    laSpread: { cx: 50, cy: 44, rx: 14, ry: 6 },
    nerves: [
      { cx: 50, cy: 44, r: 5.5, label: 'ES / PC', fullName: 'Epidural Space / Posterior Complex', lx: 58, ly: 44 },
    ],
    landmarks: [
      { x: 18, y: 24, label: 'ESM', fullName: 'Erector Spinae Muscle', color: '#e5e7eb' },
      { x: 16, y: 42, label: 'TP', fullName: 'Transverse Process', color: '#e5e7eb' },
      { x: 54, y: 22, label: 'IL', fullName: 'Interspinous Ligament', color: '#e5e7eb' },
      { x: 34, y: 54, label: 'AC', fullName: 'Anterior Complex', color: '#e5e7eb' },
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
              LA Spread (Anestesi Lokal)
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
                  {lm.label} ({lm.fullName})
                </button>
              );
            })}
          </div>

          <div className="abbr-legend">
            {cfg.nerves.map((n) => (
              <span key={n.label} className="abbr-item">
                <strong className="mono-num">{n.label}</strong> = {n.fullName}
              </span>
            ))}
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
