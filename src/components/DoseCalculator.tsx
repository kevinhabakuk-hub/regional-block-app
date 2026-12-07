import { useState } from 'react';
import { DOSE_CAVEAT, LOCAL_ANESTHETICS } from '../data/clinicalData';

interface DoseCalculatorProps {
  weightKg: number | null;
  onWeightChange: (weight: number | null) => void;
}

export function DoseCalculator({ weightKg, onWeightChange }: DoseCalculatorProps) {
  const [selectedAgentId, setSelectedAgentId] = useState<string>(LOCAL_ANESTHETICS[2].id); // Default: Bupivacaine
  const selectedAgent =
    LOCAL_ANESTHETICS.find((a) => a.id === selectedAgentId) ?? LOCAL_ANESTHETICS[0];

  const [selectedConc, setSelectedConc] = useState<number>(selectedAgent.concentrationsPercent[1] ?? selectedAgent.concentrationsPercent[0]);

  const handleAgentSelect = (agentId: string) => {
    const nextAgent = LOCAL_ANESTHETICS.find((a) => a.id === agentId);
    if (!nextAgent) return;
    setSelectedAgentId(agentId);
    if (!nextAgent.concentrationsPercent.includes(selectedConc)) {
      setSelectedConc(nextAgent.concentrationsPercent[0]);
    }
  };

  const handleWeightInput = (raw: string) => {
    if (raw.trim() === '') {
      onWeightChange(null);
      return;
    }
    const parsed = Number(raw);
    if (Number.isNaN(parsed) || parsed <= 0 || parsed > 300) {
      onWeightChange(null);
      return;
    }
    onWeightChange(parsed);
  };

  const mgPerMl = selectedConc * 10; // 1% = 10 mg/mL
  const isValidWeight = weightKg !== null && weightKg > 0 && weightKg <= 300;
  const maxDoseMg = isValidWeight ? weightKg * selectedAgent.maxDoseMgPerKg : null;
  const maxVolumeMl = maxDoseMg !== null ? maxDoseMg / mgPerMl : null;

  return (
    <section className="panel" aria-label="Kalkulator Dosis Maksimal Anestesi Lokal">
      <h1 className="page-title">Kalkulator Dosis Maksimal LA</h1>
      <p className="page-subtitle">Hitung batas atas dosis (mg) dan volume (mL) berbasis berat badan.</p>

      <div className="field-group">
        <label htmlFor="patient-weight" className="field-label">
          Berat Badan Pasien (kg)
        </label>
        <input
          id="patient-weight"
          type="number"
          inputMode="decimal"
          min={1}
          max={300}
          step="0.5"
          placeholder="Contoh: 65"
          value={weightKg ?? ''}
          onChange={(e) => handleWeightInput(e.target.value)}
          className="text-input mono-num"
        />
        <span className="field-hint">Tersimpan lokal di browser & tersinkron ke tab LAST.</span>
      </div>

      <div className="field-group">
        <span className="field-label">Pilih Agen Anestesi Lokal</span>
        <div className="option-grid">
          {LOCAL_ANESTHETICS.map((agent) => {
            const active = agent.id === selectedAgent.id;
            return (
              <button
                key={agent.id}
                type="button"
                onClick={() => handleAgentSelect(agent.id)}
                className={`option-btn ${active ? 'is-active' : ''}`}
              >
                <span className="option-name">{agent.name}</span>
                <span className="option-meta">
                  {agent.variant} · {agent.maxDoseMgPerKg} mg/kg
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="field-group">
        <span className="field-label">
          Konsentrasi Sediaan ({mgPerMl} mg/mL)
        </span>
        <div className="conc-row">
          {selectedAgent.concentrationsPercent.map((conc) => {
            const active = conc === selectedConc;
            return (
              <button
                key={conc}
                type="button"
                onClick={() => setSelectedConc(conc)}
                className={`conc-btn mono-num ${active ? 'is-active' : ''}`}
              >
                {conc}%
              </button>
            );
          })}
        </div>
      </div>

      <div className="result-box" aria-live="polite">
        {isValidWeight && maxDoseMg !== null && maxVolumeMl !== null ? (
          <>
            <div className="result-row">
              <div className="result-cell">
                <span className="result-label">Batas Dosis Maksimal</span>
                <span className="result-value mono-num">{maxDoseMg.toFixed(1)} mg</span>
              </div>
              <div className="result-cell">
                <span className="result-label">Volume Maksimal ({selectedConc}%)</span>
                <span className="result-value mono-num accent-text">{maxVolumeMl.toFixed(1)} mL</span>
              </div>
            </div>
            <p className="formula-line mono-num">
              {weightKg} kg × {selectedAgent.maxDoseMgPerKg} mg/kg = {maxDoseMg.toFixed(1)} mg ÷ {mgPerMl} mg/mL = {maxVolumeMl.toFixed(1)} mL
            </p>
          </>
        ) : (
          <p className="empty-state">Masukkan berat badan valid (1–300 kg) untuk melihat hasil kalkulasi.</p>
        )}
      </div>

      <div className="clinical-note">
        <p className="note-text">{DOSE_CAVEAT}</p>
        <p className="citation-text">Sumber: {selectedAgent.citation}</p>
      </div>
    </section>
  );
}
