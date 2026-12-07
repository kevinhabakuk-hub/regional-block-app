import { useState } from 'react';
import { REGIONAL_BLOCKS, type RegionalBlock } from '../data/clinicalData';
import { BlockVisuals } from './BlockVisuals';

type RegionFilter = 'All' | 'Upper Extremity' | 'Lower Extremity' | 'Truncal' | 'Neuraxial';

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
    <section className="panel" aria-label="Panduan 20 Blok Regional Utama">
      <div className="panel-head-row">
        <h1 className="page-title">Atlas Blok USG ({REGIONAL_BLOCKS.length})</h1>
      </div>

      <div className="filter-row filter-scroll" role="group" aria-label="Filter regio">
        {(['All', 'Upper Extremity', 'Lower Extremity', 'Truncal', 'Neuraxial'] as const).map((region) => (
          <button
            key={region}
            type="button"
            onClick={() => setFilter(region)}
            className={`filter-btn ${filter === region ? 'is-active' : ''}`}
          >
            {region === 'All'
              ? 'Semua (20)'
              : region === 'Upper Extremity'
                ? 'Upper'
                : region === 'Lower Extremity'
                  ? 'Lower'
                  : region}
          </button>
        ))}
      </div>

      <div className="block-strip" role="tablist" aria-label="Pilih blok regional">
        {visibleBlocks.map((block) => {
          const active = block.id === selectedBlock.id;
          return (
            <button
              key={block.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedBlockId(block.id)}
              className={`block-pill ${active ? 'is-active' : ''}`}
            >
              {block.name.replace(' Brachial Plexus', '').replace(' Block', '')}
            </button>
          );
        })}
      </div>

      <article className="detail-box" aria-live="polite">
        <header className="detail-header">
          <div>
            <span className="detail-region">{selectedBlock.region}</span>
            <h2 className="detail-title">{selectedBlock.name}</h2>
          </div>
          <span className="detail-vol mono-num">{selectedBlock.typicalVolume}</span>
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
