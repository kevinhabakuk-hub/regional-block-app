import { useState } from 'react';
import { DOSE_CAVEAT, LOCAL_ANESTHETICS } from '../data/clinicalData';
import { calculateLaMaxDose, parseWeightInput } from '../lib/doseMath';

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
    onWeightChange(parseWeightInput(raw));
  };

  const mgPerMl = selectedConc * 10; // 1% = 10 mg/mL
  const calc =
    weightKg !== null
      ? calculateLaMaxDose(weightKg, selectedAgent.maxDoseMgPerKg, selectedConc)
      : null;

  return (
    <section className="panel" aria-label="Kalkulator Dosis Maksimal Anestesi Lokal">
      <h1 className="page-title">Kalkulator Dosis Maksimal LA</h1>
      <p className="page-subtitle">Hitung batas atas dosis (mg) dan volume (mL) berbasis berat badan.</p>

      <div className="field-group">
        <label htmlFor="patient-weight" className="field-label">
          Berat Badan Pasien (kg)
        </label>
        <div className="weight-stepper">
          <button
            type="button"
            className="step-btn"
            aria-label="Kurangi 5 kg"
            onClick={() => onWeightChange(Math.max(1, (weightKg ?? 60) - 5))}
          >
            −5
          </button>
          <input
            id="patient-weight"
            type="number"
            inputMode="decimal"
            min={1}
            max={300}
            step="0.5"
            placeholder="60"
            value={weightKg ?? ''}
            onChange={(e) => handleWeightInput(e.target.value)}
            className="text-input mono-num"
          />
          <button
            type="button"
            className="step-btn"
            aria-label="Tambah 5 kg"
            onClick={() => onWeightChange(Math.min(300, (weightKg ?? 60) + 5))}
          >
            +5
          </button>
        </div>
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
        {calc !== null ? (
          <>
            <div className="result-row">
              <div className="result-cell">
                <span className="result-label">Batas Dosis Maksimal</span>
                <span className="result-value mono-num">{calc.maxDoseMg.toFixed(1)} mg</span>
              </div>
              <div className="result-cell">
                <span className="result-label">Volume Maksimal ({selectedConc}%)</span>
                <span className="result-value mono-num accent-text">{calc.maxVolumeMl.toFixed(1)} mL</span>
              </div>
            </div>
            <p className="formula-line mono-num">
              {weightKg} kg × {selectedAgent.maxDoseMgPerKg} mg/kg = {calc.maxDoseMg.toFixed(1)} mg ÷ {calc.mgPerMl} mg/mL = {calc.maxVolumeMl.toFixed(1)} mL
            </p>
          </>
        ) : (
          <p className="empty-state">Masukkan berat badan valid (1–300 kg) untuk melihat hasil kalkulasi.</p>
        )}
      </div>

      <div className="clinical-note">
        <p className="note-text">{DOSE_CAVEAT}</p>
      </div>
    </section>
  );
}
