import { useMemo, useState } from 'react'
import { pieces, type Piece } from '../data'
import { Reveal } from '../hooks'

const filters = ['All', 'Tailoring', 'Ceremony', 'Statement'] as const

export default function Collection({ onOpen }: { onOpen: (p: Piece) => void }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const shown = useMemo(
    () => (filter === 'All' ? pieces : pieces.filter((p) => p.line === filter)),
    [filter],
  )

  return (
    <section className="section collection" id="collection">
      <div className="section-head">
        <Reveal as="span" className="section-index">03 / The Collection</Reveal>
        <Reveal as="h2" className="section-title" delay={80}>
          Pieces in <em>Orbit</em>
        </Reveal>
        <Reveal as="p" className="section-sub" delay={160}>
          Ten signatures currently leaving the atelier. Each can be commissioned
          as shown, or re-imagined around your measurements.
        </Reveal>
      </div>
      <Reveal className="collection-filters" delay={200}>
        <div className="glass-tabs" role="tablist" aria-label="Filter collection">
          {filters.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              className={`glass-tab ${filter === f ? 'is-active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
              <span className="glass-tab-count">
                {f === 'All' ? pieces.length : pieces.filter((p) => p.line === f).length}
              </span>
            </button>
          ))}
        </div>
      </Reveal>
      <div className="collection-grid" key={filter}>
        {shown.map((p, i) => (
          <Reveal key={p.id} className="piece-card-wrap" delay={Math.min(i * 70, 420)}>
            <button className="piece-card" onClick={() => onOpen(p)} aria-label={`View ${p.name}`}>
              <div className="piece-media">
                <img src={p.image} alt={p.name} loading="lazy" />
                <div className="piece-shade" />
                <span className="glass-pill piece-line">{p.line}</span>
                <span className="piece-view glass-pill glow">View Piece</span>
              </div>
              <div className="piece-info">
                <div>
                  <h3 className="piece-name">{p.name}</h3>
                  <p className="piece-fabric">{p.fabric}</p>
                </div>
                <span className="piece-price">{p.price}</span>
              </div>
            </button>
          </Reveal>
        ))}
      </div>
    </section>
  )
}