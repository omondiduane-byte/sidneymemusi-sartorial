import { useState, type FormEvent } from 'react'
import { navLinks } from '../data'
import { scrollToId } from '../hooks'
import { submitForm } from '../api'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'error' | 'sending' | 'failed' | 'done'>('idle')

  const subscribe = async (e: FormEvent) => {
    e.preventDefault()
    if (state === 'sending') return
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setState('error')
      return
    }
    setState('sending')
    try {
      await submitForm('newsletter', { email: email.trim() })
      setState('done')
    } catch {
      setState('failed')
    }
  }

  return (
    <footer className="footer">
      <div className="footer-pattern" aria-hidden="true" />
      <div className="footer-grid">
        <div className="footer-brand">
          <p className="footer-logo">SidneyMemusi <em>Sartorial</em></p>
          <p className="footer-tag">
            Bespoke tailoring from Nairobi — where heritage is cut forward.
          </p>
          <div className="footer-newsletter">
            {state === 'done' ? (
              <p className="footer-news-done" role="status">✦ You are on the list. First dispatch arrives with the next collection.</p>
            ) : (
              <form onSubmit={subscribe} noValidate>
                <label htmlFor="nl-email" className="footer-news-label">Transmissions from the atelier</label>
                <div className="footer-news-row">
                  <input
                    id="nl-email"
                    type="email"
                    className={`glass-input ${state === 'error' ? 'has-error' : ''}`}
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setState('idle') }}
                  />
                  <button type="submit" className="glass-pill glow" aria-label="Subscribe" disabled={state === 'sending'}>
                    {state === 'sending' ? '…' : (
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                    )}
                  </button>
                </div>
                {state === 'error' && <span className="field-error">Enter a valid email to join.</span>}
                {state === 'failed' && <span className="field-error" role="alert">Could not reach the atelier — please try again.</span>}
              </form>
            )}
          </div>
        </div>
        <div className="footer-col">
          <h4>Navigate</h4>
          {navLinks.map((l) => (
            <button key={l.id} className="footer-link" onClick={() => scrollToId(l.id)}>{l.label}</button>
          ))}
        </div>
        <div className="footer-col">
          <h4>Atelier</h4>
          <p className="footer-text">Westlands, Nairobi<br />Kenya</p>
          <a className="footer-link" href="mailto:atelier@sidneymekusi.com">atelier@sidneymekusi.com</a>
          <a className="footer-link" href="tel:+254700000000">+254 700 000 000</a>
          <p className="footer-text">Tue – Sat · 10:00 – 18:00<br />Fittings by appointment</p>
        </div>
      </div>
      <div className="footer-base">
        <span>© {new Date().getFullYear()} SidneyMemusi Sartorial. All cloth, all rights reserved.</span>
        <button className="footer-top glass-pill" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          Back to the surface
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 19V5M6 11l6-6 6 6" /></svg>
        </button>
      </div>
    </footer>
  )
}