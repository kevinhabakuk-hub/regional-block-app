import { useState } from 'react';
import { REGIONAL_BLOCKS, type RegionalBlock } from '../data/clinicalData';
import { BlockVisuals } from './BlockVisuals';

type RegionFilter = 'All' | 'Upper Extremity' | 'Lower Extremity';

export function BlockGuide() {
  const [filter, setFilter] = useState<RegionFilter>('All');
  const [selectedBlockId, setSelectedBlockId] = useState<string>(REGIONAL_BLOCKS[0].id);

  const visibleBlocks =
    filter === 'All'
      ? REGIONAL_BLOCKS
      : REGIONAL_BLOCKS.filter((b) => b.region === filter);

  const selectedBlock: RegionalBlock =
    visibleBlocks.find((b) => b.id === selectedBlockId) ?? visibleBlocks[0];

  return (
    <section className="panel" aria-label="Panduan 5 Blok Regional Utama">
      <h1 className="page-title">5 Blok Regional Utama (USG)</h1>
      <p className="page-subtitle">Pilih blok untuk melihat posisi, landmark USG, volume, dan red flags.</p>

      <div className="filter-row" role="group" aria-label="Filter regio">
        {(['All', 'Upper Extremity', 'Lower Extremity'] as const).map((region) => (
          <button
            key={region}
            type="button"
            onClick={() => setFilter(region)}
            className={`filter-btn ${filter === region ? 'is-active' : ''}`}
          >
            {region === 'All' ? 'Semua (5)' : region}
          </button>
        ))}
      </div>

      <div className="block-list">
        {visibleBlocks.map((block) => {
          const active = block.id === selectedBlock.id;
          return (
            <button
              key={block.id}
              type="button"
              onClick={() => setSelectedBlockId(block.id)}
              className={`block-item ${active ? 'is-active' : ''}`}
            >
              <span className="block-item-name">{block.name}</span>
              <span className="block-item-meta mono-num">
                {block.region} · {block.typicalVolume}
              </span>
            </button>
          );
        })}
      </div>

      <article className="detail-box" aria-live="polite">
        <header className="detail-header">
          <h2 className="detail-title">{selectedBlock.name}</h2>
          <span className="detail-vol mono-num">Vol: {selectedBlock.typicalVolume}</span>
        </header>

        <BlockVisuals blockId={selectedBlock.id} />

        <dl className="detail-dl">
          <div className="detail-row">
            <dt>Indikasi</dt>
            <dd>{selectedBlock.indications}</dd>
          </div>
          <div className="detail-row">
            <dt>Posisi Pasien</dt>
            <dd>{selectedBlock.position}</dd>
          </div>
          <div className="detail-row">
            <dt>Probe &amp; Landmark USG</dt>
            <dd>{selectedBlock.probeAndLandmarks}</dd>
          </div>
        </dl>

        <div className="redflag-box">
          <h3 className="redflag-title">Red Flags &amp; Komplikasi</h3>
          <ul className="redflag-list">
            {selectedBlock.redFlags.map((flag) => (
              <li key={flag}>{flag}</li>
            ))}
          </ul>
        </div>
      </article>
    </section>
  );
}
