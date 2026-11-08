import { craftSteps } from '../data'
import { Reveal } from '../hooks'

export default function Craft() {
  return (
    <section className="section craft" id="craft">
      <div className="section-head">
        <Reveal as="span" className="section-index">04 / The Craft</Reveal>
        <Reveal as="h2" className="section-title" delay={80}>
          Three Rituals of <em>the Cut</em>
        </Reveal>
      </div>
      <div className="craft-steps">
        {craftSteps.map((s, i) => (
          <Reveal key={s.index} className={`craft-step ${i % 2 === 1 ? 'craft-step-flip' : ''}`} delay={100}>
            <figure className="craft-media">
              <img src={s.image} alt={s.title} loading="lazy" />
              <span className="craft-index" aria-hidden="true">{s.index}</span>
            </figure>
            <div className="craft-copy glass-card">
              <span className="craft-step-label">Ritual {s.index}</span>
              <h3 className="craft-title">{s.title}</h3>
              <p className="craft-text">{s.text}</p>
              <div className="craft-thread" aria-hidden="true">
                <svg viewBox="0 0 200 12" preserveAspectRatio="none">
                  <path d="M0 6 Q 25 0, 50 6 T 100 6 T 150 6 T 200 6" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 5" />
                </svg>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}