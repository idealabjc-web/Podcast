import { useEffect, useRef, useState } from 'react'
import './CalendlyModal.css'

export const CALENDLY_BASE = 'https://calendly.com/drppodcasts/30min'
const CALENDLY_SCRIPT = 'https://assets.calendly.com/assets/external/widget.js'

const THEME_PARAMS = {
  event: 'hide_event_type_details=1&hide_landing_page_details=1&hide_gdpr_banner=1&background_color=0f0a2b&text_color=ffffff&primary_color=27e6ff',
  gold: 'hide_event_type_details=1&hide_landing_page_details=1&hide_gdpr_banner=1&background_color=14090e&text_color=f1ede2&primary_color=e3be6c',
}

function loadCalendlyScript() {
  return new Promise((resolve, reject) => {
    if (window.Calendly && typeof window.Calendly.initInlineWidget === 'function') {
      resolve(window.Calendly)
      return
    }
    const existing = document.querySelector(`script[src="${CALENDLY_SCRIPT}"]`)
    if (existing) {
      if (existing.dataset.loaded === '1' && window.Calendly) {
        resolve(window.Calendly)
        return
      }
      existing.addEventListener('load', () => resolve(window.Calendly))
      existing.addEventListener('error', reject)
      return
    }
    const script = document.createElement('script')
    script.src = CALENDLY_SCRIPT
    script.async = true
    script.onload = () => {
      script.dataset.loaded = '1'
      resolve(window.Calendly)
    }
    script.onerror = reject
    document.head.appendChild(script)
  })
}

export function CalendlyInline({ theme = 'event', className = '', isModal = false, compact = false }) {
  const hostRef = useRef(null)
  const [ready, setReady] = useState(false)
  const [useFallbackIframe, setUseFallbackIframe] = useState(false)

  const widgetUrl = `${CALENDLY_BASE}?${THEME_PARAMS[theme] || THEME_PARAMS.event}`

  useEffect(() => {
    let cancelled = false
    const host = hostRef.current
    if (!host) return

    host.innerHTML = ''
    setReady(false)

    const safetyTimer = setTimeout(() => {
      if (!cancelled) setReady(true)
    }, 3200)

    loadCalendlyScript()
      .then((Calendly) => {
        if (cancelled || !hostRef.current) return
        if (Calendly && typeof Calendly.initInlineWidget === 'function') {
          Calendly.initInlineWidget({
            url: widgetUrl,
            parentElement: hostRef.current,
          })
          const iframe = hostRef.current.querySelector('iframe')
          if (iframe) {
            iframe.addEventListener('load', () => {
              if (!cancelled) setReady(true)
            })
          }
        } else {
          setUseFallbackIframe(true)
        }
      })
      .catch(() => {
        if (!cancelled) setUseFallbackIframe(true)
      })

    return () => {
      cancelled = true
      clearTimeout(safetyTimer)
      if (hostRef.current) hostRef.current.innerHTML = ''
    }
  }, [widgetUrl])

  return (
    <div
      className={`cal-inline-frame theme-${theme} ${isModal ? 'is-modal' : ''} ${compact ? 'is-compact' : ''} ${className}`}
    >
      <div className={`cal-loader ${ready ? 'is-ready' : ''}`} aria-hidden={ready}>
        <span className="cal-spinner" />
        <span>Loading live booking calendar…</span>
      </div>

      {useFallbackIframe ? (
        <iframe
          src={`${widgetUrl}&embed_domain=${encodeURIComponent(window.location.hostname)}&embed_type=Inline`}
          title="Book a discovery call with Dr. P Podcast"
          className="cal-fallback-iframe"
          onLoad={() => setReady(true)}
        />
      ) : (
        <div ref={hostRef} className="cal-widget-host" />
      )}
    </div>
  )
}

export default function CalendlyModal({ isOpen, onClose, theme = 'event' }) {
  useEffect(() => {
    if (!isOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className={`cal-overlay theme-${theme}`}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cal-modal-title"
    >
      <div className="cal-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cal-header">
          <div className="cal-title-group">
            <span className="cal-pill">
              <span className="cal-dot" />
              Discovery Call · Free Consultation
            </span>
            <h2 className="cal-title" id="cal-modal-title">
              Have Doubts? Book a Call With the Dr. P Team
            </h2>
          </div>

          <div className="cal-header-actions">
            <a
              href={CALENDLY_BASE}
              target="_blank"
              rel="noopener noreferrer"
              className="cal-ext-link"
              title="Open Calendly in a new tab"
            >
              <span>Open in New Tab</span>
              <span aria-hidden="true">↗</span>
            </a>
            <button
              type="button"
              className="cal-close"
              onClick={onClose}
              aria-label="Close booking calendar"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="cal-body">
          <CalendlyInline theme={theme} isModal />
        </div>

        <div className="cal-footer">
          <span>Questions about 2027 sessions, combo passes, or recording format? Pick any open slot above.</span>
          <span>
            Or email <a href="mailto:contact@drppodcastseries.com">contact@drppodcastseries.com</a>
          </span>
        </div>
      </div>
    </div>
  )
}
