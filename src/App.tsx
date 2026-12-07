import { useEffect, useState } from 'react';
import { DoseCalculator } from './components/DoseCalculator';

type TabId = 'dose' | 'blocks' | 'last';

const WEIGHT_STORAGE_KEY = 'rb_patient_weight_kg';

function loadStoredWeight(): number | null {
  try {
    const raw = localStorage.getItem(WEIGHT_STORAGE_KEY);
    if (!raw) return 60;
    const parsed = Number(raw);
    return Number.isFinite(parsed) && parsed > 0 && parsed <= 300 ? parsed : 60;
  } catch {
    return 60;
  }
}

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>('dose');
  const [weightKg, setWeightKg] = useState<number | null>(loadStoredWeight);

  useEffect(() => {
    try {
      if (weightKg === null) {
        localStorage.removeItem(WEIGHT_STORAGE_KEY);
      } else {
        localStorage.setItem(WEIGHT_STORAGE_KEY, String(weightKg));
      }
    } catch {
      // Ignore storage quota / private mode errors
    }
  }, [weightKg]);

  return (
    <div className="app-shell">
      <header className="top-bar">
        <span className="app-name">Regional Block Companion</span>
        <span className="weight-readout mono-num">
          {weightKg ? `BB: ${weightKg} kg` : 'BB: —'}
        </span>
      </header>

      <main className="main-content">
        {activeTab === 'dose' && (
          <DoseCalculator weightKg={weightKg} onWeightChange={setWeightKg} />
        )}
        {activeTab === 'blocks' && (
          <section className="panel">
            <h1 className="page-title">5 Blok Regional Utama</h1>
            <p className="page-subtitle">
              Tahap 3B: Daftar Interscalene, Supraclavicular, Femoral, Adductor Canal, dan Popliteal Sciatic akan dibangun pada siklus berikutnya.
            </p>
          </section>
        )}
        {activeTab === 'last' && (
          <section className="panel">
            <h1 className="page-title">Checklist Darurat LAST</h1>
            <p className="page-subtitle">
              Tahap 3C: Protokol LAST dan kalkulator Intralipid 20% berbasis BB ({weightKg ?? '—'} kg) akan dibangun pada siklus berikutnya.
            </p>
          </section>
        )}
      </main>

      <nav className="bottom-nav" aria-label="Navigasi Utama">
        <button
          type="button"
          className={`nav-btn ${activeTab === 'dose' ? 'is-active' : ''}`}
          onClick={() => setActiveTab('dose')}
        >
          Dosis
        </button>
        <button
          type="button"
          className={`nav-btn ${activeTab === 'blocks' ? 'is-active' : ''}`}
          onClick={() => setActiveTab('blocks')}
        >
          Blok (5)
        </button>
        <button
          type="button"
          className={`nav-btn ${activeTab === 'last' ? 'is-active' : ''}`}
          onClick={() => setActiveTab('last')}
        >
          LAST
        </button>
      </nav>
    </div>
  );
}

export default App;
