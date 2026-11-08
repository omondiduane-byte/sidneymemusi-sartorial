import { useEffect } from 'react'
import { pieces, type Piece } from '../data'

export default function Lightbox({
  piece,
  onClose,
  onNavigate,
  onReserve,
}: {
  piece: Piece
  onClose: () => void
  onNavigate: (p: Piece) => void
  onReserve: (id: string) => void
}) {
  const idx = pieces.findIndex((p) => p.id === piece.id)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNavigate(pieces[(idx + 1) % pieces.length])
      if (e.key === 'ArrowLeft') onNavigate(pieces[(idx - 1 + pieces.length) % pieces.length])
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [idx, onClose, onNavigate])

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={piece.name} onClick={onClose}>
      <div className="lightbox-panel glass-card" onClick={(e) => e.stopPropagation()}>
        <button className="glass-pill lightbox-close" onClick={onClose} aria-label="Close piece details">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
        <div className="lightbox-media" key={piece.id}>
          <img src={piece.image} alt={piece.name} />
        </div>
        <div className="lightbox-info">
          <span className="glass-pill lightbox-line">{piece.line}</span>
          <h3 className="lightbox-name">{piece.name}</h3>
          <p className="lightbox-desc">{piece.description}</p>
          <dl className="lightbox-specs">
            <div>
              <dt>Cloth</dt>
              <dd>{piece.fabric}</dd>
            </div>
            <div>
              <dt>Cut</dt>
              <dd>{piece.cut}</dd>
            </div>
            <div>
              <dt>Commission</dt>
              <dd className="lightbox-price">{piece.price}</dd>
            </div>
          </dl>
          <div className="lightbox-actions">
            <button className="glass-pill glow" onClick={() => onReserve(piece.id)}>
              Reserve this Piece
            </button>
            <div className="lightbox-nav">
              <button
                className="glass-pill lightbox-arrow"
                onClick={() => onNavigate(pieces[(idx - 1 + pieces.length) % pieces.length])}
                aria-label="Previous piece"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
              </button>
              <span className="lightbox-count">{idx + 1} / {pieces.length}</span>
              <button
                className="glass-pill lightbox-arrow"
                onClick={() => onNavigate(pieces[(idx + 1) % pieces.length])}
                aria-label="Next piece"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}