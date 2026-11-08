import { useEffect, useState, type FormEvent } from 'react'
import { pieces } from '../data'
import { Reveal } from '../hooks'
import { FormError, submitForm } from '../api'

interface FormState {
  name: string
  email: string
  garment: string
  date: string
  notes: string
}

const empty: FormState = { name: '', email: '', garment: '', date: '', notes: '' }

export default function Bespoke({ reserveId, onConsumed }: { reserveId: string | null; onConsumed: () => void }) {
  const [form, setForm] = useState<FormState>(empty)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [submitError, setSubmitError] = useState('')

  useEffect(() => {
    if (reserveId) {
      setForm((f) => ({ ...f, garment: reserveId }))
      setSent(false)
      onConsumed()
    }
  }, [reserveId, onConsumed])

  const set = (key: keyof FormState) => (e: { target: { value: string } }) => {
    setForm((f) => ({ ...f, [key]: e.target.value }))
    setErrors((er) => ({ ...er, [key]: undefined }))
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const next: typeof errors = {}
    if (form.name.trim().length < 2) next.name = 'Tell us your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'A valid email lets us reply.'
    if (!form.garment) next.garment = 'Choose a piece or a full commission.'
    if (!form.date) next.date = 'Pick a preferred fitting date.'
    else if (new Date(form.date) < new Date(new Date().toDateString())) next.date = 'The future only — pick an upcoming date.'
    setErrors(next)
    if (Object.keys(next).length > 0 || sending) return

    const garmentLabel = form.garment === 'commission' ? 'Full bespoke commission' : (pieces.find((p) => p.id === form.garment)?.name ?? form.garment)
    const fields = { 'bot-field': '', name: form.name.trim(), email: form.email.trim(), garment: garmentLabel, date: form.date, notes: form.notes.trim() }

    setSending(true)
    setSubmitError('')
    try {
      await submitForm('fitting', fields)
      setSent(true)
    } catch (err) {
      const code = err instanceof FormError ? err.code : 'request_failed'
      setSubmitError(
        code === 'network_error'
          ? 'The signal dropped before we could confirm. Please press send again to retry.'
          : 'The atelier is momentarily unreachable. Please try again in a moment.',
      )
    } finally {
      setSending(false)
    }
  }

  const today = new Date().toISOString().split('T')[0]

  return (
    <section className="section bespoke" id="bespoke">
      <div className="bespoke-glow" aria-hidden="true" />
      <div className="section-head">
        <Reveal as="span" className="section-index">07 / Bespoke</Reveal>
        <Reveal as="h2" className="section-title" delay={80}>
          Begin Your <em>Commission</em>
        </Reveal>
        <Reveal as="p" className="section-sub" delay={140}>
          Three fittings. Six weeks. One garment that exists nowhere else in the
          universe. Reserve a consultation at the Nairobi atelier.
        </Reveal>
      </div>
      <Reveal delay={200}>
        <div className="bespoke-panel glass-card">
          {sent ? (
            <div className="bespoke-success" role="status">
              <span className="bespoke-success-ring">
                <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M4 12.5l5 5L20 6.5" /></svg>
              </span>
              <h3>The atelier has your signal.</h3>
              <p>
                Thank you, {form.name.split(' ')[0]}. Sidney will reply to{' '}
                <strong>{form.email}</strong> within 24 hours to confirm your{' '}
                {form.garment === 'commission' ? 'bespoke commission' : pieces.find((p) => p.id === form.garment)?.name} fitting
                {form.date ? ` around ${new Date(form.date + 'T00:00:00').toLocaleDateString(undefined, { month: 'long', day: 'numeric' })}` : ''}.
              </p>
              <button className="glass-pill glow" onClick={() => { setForm(empty); setSent(false); setSubmitError('') }}>
                Start another commission
              </button>
            </div>
          ) : (
            <form className="bespoke-form" onSubmit={submit} noValidate>
              <div className="field">
                <label htmlFor="bk-name">Full name</label>
                <input id="bk-name" className={`glass-input ${errors.name ? 'has-error' : ''}`} value={form.name} onChange={set('name')} placeholder="Your name" autoComplete="name" />
                {errors.name && <span className="field-error">{errors.name}</span>}
              </div>
              <div className="field">
                <label htmlFor="bk-email">Email</label>
                <input id="bk-email" type="email" className={`glass-input ${errors.email ? 'has-error' : ''}`} value={form.email} onChange={set('email')} placeholder="you@example.com" autoComplete="email" />
                {errors.email && <span className="field-error">{errors.email}</span>}
              </div>
              <div className="field">
                <label htmlFor="bk-garment">The piece</label>
                <select id="bk-garment" className={`glass-input ${errors.garment ? 'has-error' : ''}`} value={form.garment} onChange={set('garment')}>
                  <option value="" disabled>Select a piece…</option>
                  <option value="commission">Full bespoke commission</option>
                  {pieces.map((p) => (
                    <option key={p.id} value={p.id}>{p.name} — {p.price}</option>
                  ))}
                </select>
                {errors.garment && <span className="field-error">{errors.garment}</span>}
              </div>
              <div className="field">
                <label htmlFor="bk-date">Preferred fitting date</label>
                <input id="bk-date" type="date" min={today} className={`glass-input ${errors.date ? 'has-error' : ''}`} value={form.date} onChange={set('date')} />
                {errors.date && <span className="field-error">{errors.date}</span>}
              </div>
              <div className="field field-wide">
                <label htmlFor="bk-notes">The story <span className="field-optional">(optional)</span></label>
                <textarea id="bk-notes" rows={4} className="glass-input" value={form.notes} onChange={set('notes')} placeholder="Occasion, inspirations, a colour you dream in…" />
              </div>
              <div className="field-wide bespoke-submit-row">
                {submitError && <span className="field-error bespoke-submit-error" role="alert">{submitError}</span>}
                <button type="submit" className="glass-pill glow bespoke-submit" disabled={sending}>
                  {sending ? 'Sending…' : 'Send to the Atelier'}
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </button>
                <span className="bespoke-note">Replies within 24 hours · No obligation</span>
              </div>
            </form>
          )}
        </div>
      </Reveal>
    </section>
  )
}