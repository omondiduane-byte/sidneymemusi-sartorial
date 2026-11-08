import { useEffect, useState } from 'react'
import { testimonials } from '../data'
import { Reveal } from '../hooks'

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 6000)
    return () => clearInterval(t)
  }, [paused])

  const t = testimonials[index]

  return (
    <section className="section testimonials">
      <div className="section-head">
        <Reveal as="span" className="section-index">06 / Voices</Reveal>
        <Reveal as="h2" className="section-title" delay={80}>
          Worn by <em>Believers</em>
        </Reveal>
      </div>
      <Reveal delay={150}>
        <div
          className="testimonial-stage glass-card"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <svg className="testimonial-mark" viewBox="0 0 48 36" fill="currentColor" aria-hidden="true">
            <path d="M0 36V22C0 9 7 2 20 0v8c-6 2-9 6-9 12h9v16H0zm28 0V22C28 9 35 2 48 0v8c-6 2-9 6-9 12h9v16H28z" />
          </svg>
          <div className="testimonial-body" key={index}>
            <p className="testimonial-quote">{t.quote}</p>
            <div className="testimonial-who">
              <span className="testimonial-name">{t.name}</span>
              <span className="testimonial-role">{t.role}</span>
            </div>
          </div>
          <div className="testimonial-controls">
            <button
              className="glass-pill testimonial-arrow"
              onClick={() => setIndex((index - 1 + testimonials.length) % testimonials.length)}
              aria-label="Previous testimonial"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
            </button>
            <div className="testimonial-dots" role="tablist" aria-label="Testimonials">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Testimonial ${i + 1}`}
                  className={`testimonial-dot ${i === index ? 'is-active' : ''}`}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
            <button
              className="glass-pill testimonial-arrow"
              onClick={() => setIndex((index + 1) % testimonials.length)}
              aria-label="Next testimonial"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  )
}