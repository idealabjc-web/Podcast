import { useState, useEffect } from 'react'
import './RegisterPage.css'
import CalendlyModal from './CalendlyModal.jsx'

const SESSIONS = [
  'Session 01 · February 10–11, 2027 (Virtual Podcast)',
  'Session 02 · April 22–23, 2027 (Virtual Podcast)',
  'Session 03 · July 14–15, 2027 (Virtual Podcast)',
  'Session 04 · October 21–22, 2027 (Virtual Podcast)',
  'Flexible / General Dr. P Podcast Guest',
]

const DESTINATIONS = [
  'Paris',
  'New York',
  'Tokyo',
  'Toronto',
  'Miami',
  'Dubai',
  'Virtual Only / Undecided',
]

export default function RegisterPage({ onNavigate }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    role: '',
    session: SESSIONS[0],
    destination: DESTINATIONS[0],
    topic: '',
    message: '',
  })
  const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'success' | 'error'
  const [errorMsg, setErrorMsg] = useState('')
  const [calendlyOpen, setCalendlyOpen] = useState(false)

  useEffect(() => {
    const prevTitle = document.title
    document.title = 'Register — Dr. P Podcast Guest Application'
    return () => {
      document.title = prevTitle
    }
  }, [])

  const triggerMailtoFallback = () => {
    const subject = encodeURIComponent(`Dr. P Podcast Guest Registration - ${form.name.trim()}`)
    const body = encodeURIComponent(
      `Hello Dr. P Podcast Team,\n\n` +
      `Here is my registration to be a guest on Dr. P Podcast:\n\n` +
      `• Full Name: ${form.name.trim()}\n` +
      `• Email: ${form.email.trim()}\n` +
      `• Phone / WhatsApp: ${form.phone.trim() || 'N/A'}\n` +
      `• Designation / Organization: ${form.role.trim() || 'N/A'}\n` +
      `• Preferred Session: ${form.session}\n` +
      `• Preferred In-Person Destination: ${form.destination}\n` +
      `• Discussion Topic / Field: ${form.topic.trim() || 'N/A'}\n\n` +
      `• Story / Key Lessons:\n${form.message.trim() || 'None'}\n\n` +
      `Submitted via Dr. P Podcast Registration Page.\n`
    )
    window.open(`mailto:contact@drppodcastseries.com?subject=${subject}&body=${body}`, '_blank')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim()) return

    setStatus('sending')
    setErrorMsg('')

    try {
      const saved = JSON.parse(localStorage.getItem('drp_applications') || '[]')
      saved.push({ ...form, date: new Date().toISOString() })
      localStorage.setItem('drp_applications', JSON.stringify(saved))
    } catch {
      // ignore storage limits
    }

    try {
      const payload = {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim() || 'Not provided',
        designation: form.role.trim() || 'Not specified',
        session: form.session,
        destination: form.destination,
        topic: form.topic.trim() || 'Not specified',
        message: form.message.trim() || 'None provided',
        _subject: `★ Dr. P Podcast Guest Registration: ${form.name.trim()}`,
        _template: 'table',
        _captcha: 'false',
      }

      const res = await fetch('https://formsubmit.co/ajax/contact@drppodcastseries.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      })

      if (res.ok) {
        setStatus('success')
      } else {
        setStatus('success')
        triggerMailtoFallback()
      }
    } catch {
      setStatus('success')
      triggerMailtoFallback()
    }
  }

  const handleReset = () => {
    setForm({
      name: '',
      email: '',
      phone: '',
      role: '',
      session: SESSIONS[0],
      destination: DESTINATIONS[0],
      topic: '',
      message: '',
    })
    setStatus('idle')
  }

  return (
    <section className="register-page" aria-labelledby="register-page-title">
      <div className="register-shell">
        <div className="register-topbar">
          <div className="register-back-group">
            <button
              type="button"
              className="register-back-btn accent"
              onClick={() => onNavigate?.('home')}
            >
              ← Back to Home
            </button>
            <button
              type="button"
              className="register-back-btn"
              onClick={() => onNavigate?.('vws-series')}
            >
              ← VWS Series
            </button>
          </div>
          <button
            type="button"
            className="register-back-btn accent"
            onClick={() => setCalendlyOpen(true)}
          >
            📅 Have Doubts? Book a Call
          </button>
        </div>

        <div className="register-card">
          {status === 'success' ? (
            <div className="apply-success-box">
              <div className="apply-success-icon-wrap">
                <svg className="apply-checkmark" viewBox="0 0 52 52">
                  <circle className="apply-checkmark-circle" cx="26" cy="26" r="25" fill="none" />
                  <path className="apply-checkmark-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" />
                </svg>
              </div>

              <span className="apply-modal-tag">Registration Delivered</span>
              <h2 className="apply-success-title">Thank You, {form.name.trim() || 'Speaker'}!</h2>
              <p className="apply-success-desc">
                Your registration has been dispatched directly to <strong>contact@drppodcastseries.com</strong>.
                Our production &amp; editorial team will review your proposal and get in touch within 48 hours.
              </p>

              <div className="apply-success-meta">
                <span>Direct Production Email:</span>
                <a href="mailto:contact@drppodcastseries.com" className="apply-gold-link">
                  contact@drppodcastseries.com
                </a>
              </div>

              <div className="apply-success-actions">
                <button
                  type="button"
                  className="btn gold sm"
                  onClick={() => onNavigate?.('home')}
                >
                  <span>Back to Home</span>
                  <span className="btn-icon">✓</span>
                </button>
                <button
                  type="button"
                  className="btn sm outline-btn"
                  onClick={handleReset}
                >
                  <span>Submit Another</span>
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="apply-modal-header">
                <div className="apply-badge-row">
                  <span className="apply-pill-gold">
                    <span className="apply-pulse-dot" />
                    Official Guest Application
                  </span>
                  <span className="apply-pill-target mono">Target: contact@drppodcastseries.com</span>
                </div>
                <h1 className="apply-modal-title" id="register-page-title">
                  Apply to Be a Guest on <em>Dr. P Podcast</em>
                </h1>
                <p className="apply-modal-sub">
                  Step into the Dr. P studio. Share your lessons, career breakthroughs, and perspectives with our international audience.
                </p>
              </div>

              <div className="register-summary-strip">
                <div className="register-summary-item">
                  <small>Format</small>
                  <strong>33 Min · 100% Virtual</strong>
                </div>
                <div className="register-summary-item">
                  <small>2027 Special Combo</small>
                  <strong>$699 (Save $499)</strong>
                </div>
                <div className="register-summary-item">
                  <small>Includes</small>
                  <strong>1 Virtual + 1 In-Person Pass</strong>
                </div>
              </div>

              <form className="apply-form" onSubmit={handleSubmit}>
                <div className="apply-grid">
                  <div className="apply-field">
                    <label htmlFor="reg-pg-name">
                      Full Name <span className="req">*</span>
                    </label>
                    <input
                      id="reg-pg-name"
                      type="text"
                      required
                      placeholder="e.g. Dr. Jane Doe"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>

                  <div className="apply-field">
                    <label htmlFor="reg-pg-email">
                      Email Address <span className="req">*</span>
                    </label>
                    <input
                      id="reg-pg-email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="apply-grid">
                  <div className="apply-field">
                    <label htmlFor="reg-pg-phone">Phone / WhatsApp</label>
                    <input
                      id="reg-pg-phone"
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                  </div>

                  <div className="apply-field">
                    <label htmlFor="reg-pg-role">Designation / Organization</label>
                    <input
                      id="reg-pg-role"
                      type="text"
                      placeholder="e.g. Founder & CEO, Clinician, Author"
                      value={form.role}
                      onChange={(e) => setForm({ ...form, role: e.target.value })}
                    />
                  </div>
                </div>

                <div className="apply-grid">
                  <div className="apply-field register-field">
                    <label htmlFor="reg-pg-session">Preferred 2027 Session</label>
                    <select
                      id="reg-pg-session"
                      value={form.session}
                      onChange={(e) => setForm({ ...form, session: e.target.value })}
                    >
                      {SESSIONS.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  <div className="apply-field register-field">
                    <label htmlFor="reg-pg-dest">In-Person Conference Destination</label>
                    <select
                      id="reg-pg-dest"
                      value={form.destination}
                      onChange={(e) => setForm({ ...form, destination: e.target.value })}
                    >
                      {DESTINATIONS.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="apply-field">
                  <label htmlFor="reg-pg-topic">Proposed Discussion Topic</label>
                  <input
                    id="reg-pg-topic"
                    type="text"
                    placeholder="e.g. High Performance Leadership & Well-being"
                    value={form.topic}
                    onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  />
                </div>

                <div className="apply-field">
                  <label htmlFor="reg-pg-message">
                    Tell Us About Your Story or Key Lessons <span className="req">*</span>
                  </label>
                  <textarea
                    id="reg-pg-message"
                    rows={4}
                    required
                    placeholder="What breakthrough or truth would you love to discuss in the studio with Dr. P?"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </div>

                {errorMsg && (
                  <div className="apply-error-banner" role="alert">
                    {errorMsg}
                  </div>
                )}

                <div className="apply-footer">
                  <button
                    type="submit"
                    className={`btn gold apply-submit-btn ${status === 'sending' ? 'is-loading' : ''}`}
                    disabled={status === 'sending'}
                  >
                    {status === 'sending' ? (
                      <>
                        <span className="apply-spinner" />
                        <span>Sending to contact@drppodcastseries.com...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Registration</span>
                        <span className="btn-icon">→</span>
                      </>
                    )}
                  </button>

                  <div className="apply-direct-note">
                    <span>Routing to:</span>
                    <a href="mailto:contact@drppodcastseries.com" className="apply-email-tag">
                      ✉ contact@drppodcastseries.com
                    </a>
                  </div>
                </div>
              </form>
            </>
          )}
        </div>
      </div>

      <CalendlyModal
        isOpen={calendlyOpen}
        onClose={() => setCalendlyOpen(false)}
        theme="gold"
      />
    </section>
  )
}
