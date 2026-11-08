const words = ['Bespoke', 'Afro-Futurist', 'Hand-Cut', 'Nairobi', 'Half-Canvas', 'One of One', 'Sartorial']

export default function Marquee() {
  const row = [...words, ...words]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row.map((w, i) => (
          <span key={i} className="marquee-item">
            {w}
            <svg viewBox="0 0 24 24" width="14" height="14" className="marquee-star" fill="currentColor">
              <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  )
}