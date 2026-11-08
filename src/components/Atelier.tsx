import { Reveal, useCountUp, useInView } from '../hooks'

function Stat({ value, suffix, label, active }: { value: number; suffix: string; label: string; active: boolean }) {
  const n = useCountUp(value, active)
  return (
    <div className="stat glass-card">
      <span className="stat-value">{n}{suffix}</span>
      <span className="stat-label">{label}</span>
    </div>
  )
}

export default function Atelier() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  return (
    <section className="section atelier" id="atelier">
      <div className="section-head">
        <Reveal as="span" className="section-index">02 / The Atelier</Reveal>
        <Reveal as="h2" className="section-title" delay={80}>
          The Hands Behind<br /><em>the Horizon</em>
        </Reveal>
      </div>
      <div className="atelier-grid">
        <div className="atelier-portraits">
          <Reveal className="atelier-portrait atelier-portrait-main" delay={100}>
            <figure className="portrait-frame">
              <img src="/assets/26658.webp" alt="Sidney Memusi seated in his double-breasted oatmeal suit" loading="lazy" />
              <figcaption className="glass-pill portrait-tag">Sidney Memusi — Founder & Cutter</figcaption>
            </figure>
          </Reveal>
          <Reveal className="atelier-portrait atelier-portrait-alt" delay={260}>
            <figure className="portrait-frame">
              <img src="/assets/26659.webp" alt="Sidney Memusi in the atelier lounge" loading="lazy" />
            </figure>
          </Reveal>
          <div className="atelier-ring" aria-hidden="true" />
        </div>
        <div className="atelier-copy">
          <Reveal as="p" className="atelier-lede" delay={120}>
            “A suit is a time machine. It carries where you come from into every
            room you are about to enter.”
          </Reveal>
          <Reveal as="p" className="atelier-text" delay={200}>
            Sidney Memusi cuts cloth the way griots tell stories — with rhythm,
            restraint, and one unforgettable line. Trained in classical tailoring
            and raised on the colour and geometry of East African life, he builds
            garments that feel excavated from a future that already remembers us.
          </Reveal>
          <Reveal as="p" className="atelier-text" delay={280}>
            Every commission is drawn by hand, canvassed by hand, and finished by
            hand in the Nairobi atelier. No two pieces leave the table identical —
            because no two clients arrive with the same story.
          </Reveal>
          <div className="atelier-stats" ref={ref}>
            <Stat value={12} suffix="+" label="Years at the cutting table" active={inView} />
            <Stat value={640} suffix="+" label="Commissions delivered" active={inView} />
            <Stat value={38} suffix="" label="Cloths in the house library" active={inView} />
          </div>
        </div>
      </div>
    </section>
  )
}