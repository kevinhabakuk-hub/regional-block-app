import { useEffect, useState } from 'react';
import { BlockGuide } from './components/BlockGuide';
import { DoseCalculator } from './components/DoseCalculator';
import { LastChecklist } from './components/LastChecklist';
import { parseStoredWeight } from './lib/doseMath';

type TabId = 'dose' | 'blocks' | 'last';

const WEIGHT_STORAGE_KEY = 'rb_patient_weight_kg';

function loadStoredWeight(): number | null {
  try {
    return parseStoredWeight(localStorage.getItem(WEIGHT_STORAGE_KEY));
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
        <span className="app-brand">
          <img src="./icon.svg" alt="" className="app-logo" width={20} height={20} />
          <span className="app-name">bakuksblock</span>
        </span>
        <span className="weight-readout mono-num">
          {weightKg ? `BB: ${weightKg} kg` : 'BB: —'}
        </span>
      </header>

      <main className="main-content">
        {activeTab === 'dose' && (
          <DoseCalculator weightKg={weightKg} onWeightChange={setWeightKg} />
        )}
        {activeTab === 'blocks' && <BlockGuide />}
        {activeTab === 'last' && (
          <LastChecklist weightKg={weightKg} onGoToDose={() => setActiveTab('dose')} />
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
          Blok (20)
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
