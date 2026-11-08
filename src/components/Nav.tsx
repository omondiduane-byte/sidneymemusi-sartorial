import { useEffect, useState } from 'react'
import { navLinks } from '../data'
import { scrollToId, useScrollY } from '../hooks'

function Monogram() {
  return (
    <svg viewBox="0 0 32 32" className="monogram" aria-hidden="true">
      <path d="M16 4l9 5v14l-9 5-9-5V9z" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 10v12M11.5 12.5v7M20.5 12.5v7" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  )
}

export default function Nav() {
  const y = useScrollY()
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const doc = document.documentElement
    const max = doc.scrollHeight - window.innerHeight
    setProgress(max > 0 ? Math.min(y / max, 1) : 0)
  }, [y])

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => !!el)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const go = (id: string) => {
    setOpen(false)
    scrollToId(id)
  }

  return (
    <>
      <header className={`nav ${y > 40 ? 'nav-scrolled' : ''}`}>
        <div className="nav-progress" style={{ transform: `scaleX(${progress})` }} />
        <button className="nav-brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="SidneyMemusi Sartorial — back to top">
          <Monogram />
          <span className="nav-brand-text">
            <strong>SidneyMemusi</strong>
            <em>Sartorial</em>
          </span>
        </button>
        <nav className="nav-links" aria-label="Primary">
          {navLinks.map((l) => (
            <button
              key={l.id}
              className={`glass-pill nav-link ${active === l.id ? 'is-active' : ''}`}
              onClick={() => go(l.id)}
            >
              {l.label}
            </button>
          ))}
        </nav>
        <button className="glass-pill nav-cta glow" onClick={() => go('bespoke')}>
          Book a Fitting
        </button>
        <button
          className={`glass-pill nav-burger ${open ? 'is-open' : ''}`}
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          <span />
          <span />
        </button>
      </header>
      <div className={`mobile-menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <div className="mobile-menu-orb" />
        {navLinks.map((l, i) => (
          <button
            key={l.id}
            className="mobile-menu-link"
            style={{ transitionDelay: open ? `${120 + i * 70}ms` : '0ms' }}
            onClick={() => go(l.id)}
            tabIndex={open ? 0 : -1}
          >
            <span className="mobile-menu-index">0{i + 1}</span>
            {l.label}
          </button>
        ))}
        <button className="glass-pill glow mobile-menu-cta" onClick={() => go('bespoke')} tabIndex={open ? 0 : -1}>
          Book a Fitting
        </button>
      </div>
    </>
  )
}