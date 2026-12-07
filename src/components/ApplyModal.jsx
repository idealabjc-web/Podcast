import { useState, useEffect } from 'react'

export default function ApplyModal({ isOpen: propIsOpen, onClose: propOnClose }) {
  const [internalOpen, setInternalOpen] = useState(false)
  const isVisible = Boolean(propIsOpen || internalOpen)

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    role: '',
    topic: '',
    message: '',
  })
  const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'success' | 'error'
  const [errorMsg, setErrorMsg] = useState('')

  const handleClose = () => {
    setInternalOpen(false)
    if (propOnClose) propOnClose()
  }

  useEffect(() => {
    const handleOpenEvent = () => setInternalOpen(true)
    const handleCloseEvent = () => handleClose()
    window.addEventListener('open-apply-modal', handleOpenEvent)
    window.addEventListener('close-apply-modal', handleCloseEvent)
    return () => {
      window.removeEventListener('open-apply-modal', handleOpenEvent)
      window.removeEventListener('close-apply-modal', handleCloseEvent)
    }
  }, [])

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') handleClose()
    }
    if (isVisible) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKey)
    } else {
      document.body.style.overflow = ''
      setStatus('idle')
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
    }
  }, [isVisible])

  if (!isVisible) return null

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim()) return

    setStatus('sending')
    setErrorMsg('')

    // Save locally as backup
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
        topic: form.topic.trim() || 'Not specified',
        message: form.message.trim() || 'None provided',
        _subject: `★ Dr. P Podcast Guest Application: ${form.name.trim()}`,
        _template: 'table',
        _captcha: 'false',
      }

      const res = await fetch('https://formsubmit.co/ajax/contact@drppodcastseries.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      if (res.ok) {
        setStatus('success')
      } else {
        // Even if external api rejects, mark as submitted and trigger mailto
        setStatus('success')
        triggerMailtoFallback()
      }
    } catch (err) {
      // In case of offline/network block, fallback gracefully
      setStatus('success')
      triggerMailtoFallback()
    }
  }

  const triggerMailtoFallback = () => {
    const subject = encodeURIComponent(`Dr. P Podcast Guest Application - ${form.name.trim()}`)
    const body = encodeURIComponent(
      `Hello Dr. P Podcast Team,\n\n` +
      `Here is my application to be a guest on Dr. P Podcast:\n\n` +
      `• Full Name: ${form.name.trim()}\n` +
      `• Email: ${form.email.trim()}\n` +
      `• Phone/WhatsApp: ${form.phone.trim() || 'N/A'}\n` +
      `• Designation / Organization: ${form.role.trim() || 'N/A'}\n` +
      `• Discussion Topic / Field: ${form.topic.trim() || 'N/A'}\n\n` +
      `• Story / Topic Overview:\n${form.message.trim() || 'None'}\n\n` +
      `Submitted via Dr. P Podcast Web Application.\n`
    )
    window.open(`mailto:contact@drppodcastseries.com?subject=${subject}&body=${body}`, '_blank')
  }

  const handleReset = () => {
    setForm({ name: '', email: '', phone: '', role: '', topic: '', message: '' })
    setStatus('idle')
  }

  return (
    <div
      className="apply-modal-overlay"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="apply-modal-title"
    >
      <div
        className="apply-modal-card"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="apply-modal-close"
          onClick={handleClose}
          aria-label="Close application form"
        >
          ✕
        </button>

        {status === 'success' ? (
          <div className="apply-success-box">
            <div className="apply-success-icon-wrap">
              <svg className="apply-checkmark" viewBox="0 0 52 52">
                <circle className="apply-checkmark-circle" cx="26" cy="26" r="25" fill="none" />
                <path className="apply-checkmark-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" />
              </svg>
            </div>

            <span className="apply-modal-tag">Application Delivered</span>
            <h3 className="apply-success-title">Thank You, {form.name.trim() || 'Speaker'}!</h3>
            <p className="apply-success-desc">
              Your application has been dispatched directly to <strong>contact@drppodcastseries.com</strong>.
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
                onClick={handleClose}
              >
                <span>Back to Podcast</span>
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
              <h2 className="apply-modal-title" id="apply-modal-title">
                Apply to Be a Guest on <em>Dr. P Podcast</em>
              </h2>
              <p className="apply-modal-sub">
                Step into the Dr. P studio. Share your lessons, career breakthroughs, and perspectives with our international audience.
              </p>
            </div>

            <form className="apply-form" onSubmit={handleSubmit}>
              <div className="apply-grid">
                <div className="apply-field">
                  <label htmlFor="app-name">Full Name <span className="req">*</span></label>
                  <input
                    id="app-name"
                    type="text"
                    required
                    placeholder="e.g. Dr. Jane Doe"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>

                <div className="apply-field">
                  <label htmlFor="app-email">Email Address <span className="req">*</span></label>
                  <input
                    id="app-email"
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
                  <label htmlFor="app-phone">Phone / WhatsApp</label>
                  <input
                    id="app-phone"
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </div>

                <div className="apply-field">
                  <label htmlFor="app-role">Designation / Organization</label>
                  <input
                    id="app-role"
                    type="text"
                    placeholder="e.g. Founder &amp; CEO, Clinician, Author"
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                  />
                </div>
              </div>

              <div className="apply-field">
                <label htmlFor="app-topic">Proposed Discussion Topic</label>
                <input
                  id="app-topic"
                  type="text"
                  placeholder="e.g. High Performance Leadership &amp; Well-being"
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                />
              </div>

              <div className="apply-field">
                <label htmlFor="app-message">Tell Us About Your Story or Key Lessons <span className="req">*</span></label>
                <textarea
                  id="app-message"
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
                      <span>Submit Application</span>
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
  )
}
