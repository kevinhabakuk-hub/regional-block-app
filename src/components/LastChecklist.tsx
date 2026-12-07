import { useEffect, useState } from 'react';
import {
  LAST_CITATION,
  LAST_PROTOCOL_STEPS,
  LAST_RECOGNITION_SIGNS,
} from '../data/clinicalData';

interface LastChecklistProps {
  weightKg: number | null;
  onGoToDose: () => void;
}

const CHECKED_STORAGE_KEY = 'rb_last_checked_steps';

function loadCheckedSteps(): string[] {
  try {
    const raw = localStorage.getItem(CHECKED_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function LastChecklist({ weightKg, onGoToDose }: LastChecklistProps) {
  const [checkedIds, setCheckedIds] = useState<string[]>(loadCheckedSteps);

  useEffect(() => {
    try {
      localStorage.setItem(CHECKED_STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage errors
    }
  }, [checkedIds]);

  const toggleStep = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const resetChecklist = () => {
    setCheckedIds([]);
  };

  const isValidWeight = weightKg !== null && weightKg > 0 && weightKg <= 300;
  const bolusMl = isValidWeight ? weightKg * 1.5 : null;

  return (
    <section className="panel" aria-label="Checklist Darurat LAST">
      <div className="last-banner">
        <h1 className="page-title danger-text">Protokol Darurat LAST</h1>
        <p className="last-sub">Local Anesthetic Systemic Toxicity — 3 Pilar: Kejang, Airway/ACLS, 20% Lipid Emulsion.</p>
      </div>

      <div className="lipid-box" aria-live="polite">
        <div className="lipid-header">
          <span className="lipid-label">Bolus Awal 20% Lipid Emulsion (1.5 mL/kg)</span>
          <button type="button" className="link-btn" onClick={onGoToDose}>
            Ubah BB
          </button>
        </div>
        {isValidWeight && bolusMl !== null ? (
          <>
            <div className="lipid-value mono-num">{bolusMl.toFixed(1)} mL IV</div>
            <p className="formula-line mono-num">
              {weightKg} kg × 1.5 mL/kg = {bolusMl.toFixed(1)} mL (tersinkron dari tab Dosis)
            </p>
          </>
        ) : (
          <p className="empty-state">
            Berat badan belum diisi. Tap &ldquo;Ubah BB&rdquo; di kanan atas kotak ini untuk menghitung bolus.
          </p>
        )}
      </div>

      <div className="signs-box">
        <h2 className="section-kicker">Tanda Awal &amp; Red Flags</h2>
        <ul className="signs-list">
          {LAST_RECOGNITION_SIGNS.map((sign) => (
            <li key={sign}>{sign}</li>
          ))}
        </ul>
      </div>

      <div className="checklist-header">
        <h2 className="section-kicker">
          Langkah Tindakan ({checkedIds.length}/{LAST_PROTOCOL_STEPS.length})
        </h2>
        {checkedIds.length > 0 && (
          <button type="button" className="link-btn" onClick={resetChecklist}>
            Reset
          </button>
        )}
      </div>

      <div className="checklist">
        {LAST_PROTOCOL_STEPS.map((step) => {
          const checked = checkedIds.includes(step.id);
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => toggleStep(step.id)}
              className={`check-item ${checked ? 'is-checked' : ''}`}
              aria-pressed={checked}
            >
              <span className="check-box mono-num" aria-hidden="true">
                {checked ? '✓' : ''}
              </span>
              <span className="check-body">
                <span className="check-phase">{step.phase}</span>
                <span className="check-action">{step.action}</span>
                <span className="check-detail">{step.detail}</span>
              </span>
            </button>
          );
        })}
      </div>

      <p className="citation-text" style={{ marginTop: '14px' }}>
        Sumber: {LAST_CITATION}
      </p>
    </section>
  );
}
