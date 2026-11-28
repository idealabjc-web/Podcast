import { useState, useEffect, useRef } from 'react'
import podcastDubaiImg from '../img/Podcast.jpeg'

export default function DubaiHighlight({ onNavigate, onOpenApply }) {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [isZoomed, setIsZoomed] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false)
        setIsZoomed(false)
      }
    }
    if (lightboxOpen) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKey)
    } else {
      document.body.style.overflow = ''
      setIsZoomed(false)
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
    }
  }, [lightboxOpen])

  useEffect(() => {
    const root = sectionRef.current
    if (!root) return
    const rvEls = root.querySelectorAll('.rv')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -4% 0px' }
    )
    rvEls.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const scrollToHow = () => {
    const el = document.getElementById('register') || document.getElementById('how')
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 70
      window.scrollTo({ top, left: 0, behavior: 'smooth' })
    }
  }

  return (
    <section className="dubai-section" id="dubai" ref={sectionRef} aria-label="Recent Podcast Recorded Live in Dubai">
      <div className="dubai-glow" aria-hidden="true" />

      <div className="wrap">
        {/* Compact Theatrical Section Header */}
        <div className="dubai-header-compact rv in">
          <div className="dubai-badge-row">
            <span className="dubai-pill-gold">
              <span className="dubai-pulse-dot" />
              Special Edition
            </span>
            <span className="dubai-pill-location mono">📍 Dubai, UAE</span>
            <span className="dubai-pill-tag mono">Recent Broadcast</span>
          </div>
          <h2 className="dubai-compact-title">
            Recent Podcast Made Live in <em>Dubai.</em>
          </h2>
        </div>

        {/* Grand Showcase Grid */}
        <div className="dubai-showcase-grid rv in">
          <div
            className="dubai-media-card"
            onClick={() => setLightboxOpen(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                setLightboxOpen(true)
              }
            }}
            aria-label="Enlarge the Dr. P Podcast Dubai Live broadcast poster"
          >
            <div className="dubai-media-inner">
              <img
                src={podcastDubaiImg}
                alt="Dr. P Podcast live broadcast sessions filmed on location in Dubai with Dr. P and keynote guests"
                className="dubai-media-img"
                loading="eager"
              />
              <div className="dubai-overlay-tag">
                <span className="dubai-zoom-btn">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    <line x1="11" y1="8" x2="11" y2="14" />
                    <line x1="8" y1="11" x2="14" y2="11" />
                  </svg>
                  Click To Enlarge
                </span>
              </div>
            </div>
          </div>

          {/* Details & Editorial Column */}
          <div className="dubai-info-col">
            <div className="dubai-callout-card">
              <span className="dubai-callout-sub mono">Global Broadcast Array · Dubai Edition</span>
              <h3 className="dubai-callout-title">
                Three Ages. Three Questions. <br />
                <span className="gold-shimmer-word">Will You Be Next?</span>
              </h3>
              <p className="dubai-callout-desc">
                Ten unscripted dialogues filmed on location in Dubai — exploring Leadership, Innovation, and Women Empowerment in our signature broadcast suite.
              </p>

              <div className="dubai-stats-list">
                <div className="dubai-stat-item">
                  <b className="mono">10+</b>
                  <span>Live Dubai Keynotes</span>
                </div>
                <div className="dubai-stat-item">
                  <b className="mono">4K</b>
                  <span>Multi-Angle Broadcast</span>
                </div>
                <div className="dubai-stat-item">
                  <b className="mono">Global</b>
                  <span>International Leaders</span>
                </div>
              </div>

              <div className="dubai-actions-row">
                <button
                  type="button"
                  className="btn gold sm"
                  onClick={() => {
                    if (typeof onOpenApply === 'function') onOpenApply()
                    window.dispatchEvent(new CustomEvent('open-apply-modal'))
                  }}
                >
                  <span>Apply now</span>
                  <span className="btn-icon">→</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fully Styled Centered Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="spk-lightbox"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="dubai-lb-title"
        >
          <div className="spk-lightbox-header" onClick={(e) => e.stopPropagation()}>
            <div className="spk-lightbox-info">
              <b id="dubai-lb-title">Dr. P Podcast · Live in Dubai Special Edition</b>
              <span>Recent Live Broadcast Sessions · Dubai, UAE</span>
            </div>
            <div className="spk-lightbox-controls">
              <button
                type="button"
                className="spk-lightbox-btn"
                onClick={() => setIsZoomed((z) => !z)}
                title={isZoomed ? 'Zoom out' : 'Zoom in (100%)'}
              >
                {isZoomed ? '⊖ Zoom Out' : '⊕ Zoom In'}
              </button>
              <a
                href={podcastDubaiImg}
                download="Dr-P-Podcast-Dubai-Edition.jpeg"
                className="spk-lightbox-btn primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                ↓ Download HD
              </a>
              <button
                type="button"
                className="spk-lightbox-close"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close lightbox"
              >
                ✕
              </button>
            </div>
          </div>

          <div
            className={`spk-lightbox-body ${isZoomed ? 'zoomed' : ''}`}
            onClick={(e) => {
              e.stopPropagation()
              setIsZoomed((z) => !z)
            }}
            title="Click image to toggle zoom"
          >
            <img
              src={podcastDubaiImg}
              alt="Dr. P Podcast Live in Dubai full resolution collage"
              className="spk-lightbox-img"
            />
          </div>
        </div>
      )}
    </section>
  )
}
