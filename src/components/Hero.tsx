import { useEffect, useRef } from 'react'
import { scrollToId } from '../hooks'

export default function Hero() {
  const imgRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const y = window.scrollY
        if (imgRef.current) {
          imgRef.current.style.transform = `translateY(${y * 0.28}px) scale(${1 + Math.min(y / 4000, 0.08)})`
        }
        if (contentRef.current) {
          contentRef.current.style.transform = `translateY(${y * 0.12}px)`
          contentRef.current.style.opacity = `${Math.max(1 - y / 620, 0)}`
        }
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section className="hero" id="top">
      <div className="hero-media" ref={imgRef}>
        <img src="/assets/7301.jpg" alt="Sidney Memusi walking through Nairobi in the Midnight Pinstripe suit" />
        <div className="hero-media-shade" />
      </div>
      <div className="hero-orbit hero-orbit-a" aria-hidden="true" />
      <div className="hero-orbit hero-orbit-b" aria-hidden="true" />
      <div className="hero-content" ref={contentRef}>
        <p className="hero-kicker enter enter-1">
          <span className="hero-kicker-line" />
          Est. Nairobi · Cut for the Future
          <span className="hero-kicker-line" />
        </p>
        <h1 className="hero-title">
          <span className="enter enter-2">Heritage,</span>
          <span className="enter enter-3 hero-title-glow">Tailored</span>
          <span className="enter enter-4">Forward.</span>
        </h1>
        <p className="hero-sub enter enter-5">
          SidneyMemusi Sartorial builds bespoke suits where African memory meets
          tomorrow’s silhouette — hand-cut, half-remembered, never repeated.
        </p>
        <div className="hero-actions enter enter-6">
          <button className="glass-pill glow hero-btn" onClick={() => scrollToId('collection')}>
            Explore the Collection
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </button>
          <button className="glass-pill hero-btn" onClick={() => scrollToId('bespoke')}>
            Commission Bespoke
          </button>
        </div>
      </div>
      <button className="hero-scrollcue" onClick={() => scrollToId('atelier')} aria-label="Scroll to the atelier">
        <span className="hero-scrollcue-dot" />
        <span className="hero-scrollcue-text">Scroll</span>
      </button>
      <div className="hero-side-note" aria-hidden="true">01 / Origin — Nairobi, Kenya</div>
    </section>
  )
}