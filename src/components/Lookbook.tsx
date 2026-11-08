import { useEffect, useRef } from 'react'
import { lookbook } from '../data'
import { Reveal } from '../hooks'

export default function Lookbook() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let raf = 0
    const update = () => {
      const section = sectionRef.current
      const track = trackRef.current
      if (!section || !track) return
      if (window.innerWidth < 860) {
        track.style.transform = ''
        return
      }
      const rect = section.getBoundingClientRect()
      const total = section.offsetHeight - window.innerHeight
      const progress = Math.min(Math.max(-rect.top / total, 0), 1)
      const distance = track.scrollWidth - window.innerWidth + 80
      track.style.transform = `translateX(${-progress * distance}px)`
    }
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section className="lookbook" id="lookbook" ref={sectionRef}>
      <div className="lookbook-sticky">
        <div className="section-head lookbook-head">
          <Reveal as="span" className="section-index">05 / The Lookbook</Reveal>
          <Reveal as="h2" className="section-title" delay={80}>
            Field Notes from <em>the Future</em>
          </Reveal>
          <Reveal as="p" className="section-sub" delay={140}>
            Keep scrolling — the reel moves with you.
          </Reveal>
        </div>
        <div className="lookbook-viewport">
          <div className="lookbook-track" ref={trackRef}>
            {lookbook.map((l, i) => (
              <figure key={i} className="lookbook-frame">
                <img src={l.image} alt={l.caption} loading="lazy" />
                <figcaption className="glass-pill lookbook-caption">
                  <span className="lookbook-num">{String(i + 1).padStart(2, '0')}</span>
                  {l.caption}
                </figcaption>
              </figure>
            ))}
            <div className="lookbook-end">
              <span className="lookbook-end-glyph" aria-hidden="true">✦</span>
              <p>Shot on location.<br />Nairobi, always.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}