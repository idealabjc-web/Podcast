import { E, S } from '../data.js'
import RemindButton from './RemindButton.jsx'

const STEPS = [
  ['01', 'Apply', "Tell us your topic and one story you'd like to share. Takes 5 minutes."],
  ['02', 'Prep call', 'A short call to shape your outline. No scripts, no slides.'],
  ['03', 'Record', 'About 40 minutes in the Dr. P studio. We handle all the audio.'],
  ['04', 'Publish', 'Your episode, clips and profile page go live, with your next sessions listed.'],
]
const FAQ = [
  ['Do I need experience?', 'No. Many guests are first-time speakers. Nerves are welcome.'],
  ['How long is a session?', 'Recording takes about 40 to 50 minutes. The prep call is 15.'],
  ['Can I promote my own sessions?', 'Yes. Upcoming sessions appear on your profile and in the Coming up list, with a reminder button for listeners.'],
]

export default function HowItWorks({ onProfile, onNavigate, onOpenApply, isPage = false }) {
  const upcoming = S.flatMap((s, i) => s.up.map((u) => ({ ...u, i })))

  return (
    <section className="how" id="how">
      <div className="hw">
        <small className="eyebrow" style={{ color: '#7a5a2c' }}>For speakers</small>
        <h2 className="hd">How Dr. P Podcast Works</h2>
        <p style={{ maxWidth: 600, lineHeight: 1.7, margin: '14px 0 0' }}>
          Every guest has a profile with their story, key lessons, this episode, and the sessions they're hosting next.
        </p>
        <div className="steps">
          {STEPS.map(([n, h, p]) => (
            <div key={n}>
              <b>{n}</b>
              <h4>{h}</h4>
              <p>{p}</p>
            </div>
          ))}
        </div>

        {!isPage && onNavigate && (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 12, margin: '30px 0 40px' }}>
            <div>
              <h2 className="hd" style={{ margin: 0 }}>Meet the speakers</h2>
              <p style={{ color: '#555', margin: '4px 0 0', fontSize: '0.85rem' }}>
                Explore full profiles, topics, and key takeaways from all {E.length} Season 01 guests.
              </p>
            </div>
            <button
              type="button"
              className="btn gold"
              onClick={() => onNavigate('speakers')}
            >
              <span>Explore Speakers Directory ({E.length})</span>
              <span className="btn-icon">→</span>
            </button>
          </div>
        )}

        {/* ========================================================
            OFFICIAL SPEAKER & GUEST REGISTRATION BANNER
           ======================================================== */}
        <div className="drp-register-card" id="register">
          <div className="drp-register-badge">
            <span className="drp-register-dot" />
            <span>Official Guest &amp; Speaker Registration</span>
          </div>

          <h3 className="drp-register-title">
            Register to Be a Guest on <em>Dr. P Podcast</em>
          </h3>
          <p className="drp-register-sub">
            Share your voice, insights, and journey with our global audience. Click below to open the guest application form — all submissions are routed directly to <strong>contact@drppodcastseries.com</strong>.
          </p>

          <div style={{ display: 'flex', gap: '14px', alignItems: 'center', flexWrap: 'wrap', marginTop: '16px' }}>
            <button
              type="button"
              className="btn gold drp-submit-btn"
              onClick={() => {
                if (typeof onOpenApply === 'function') onOpenApply()
                window.dispatchEvent(new CustomEvent('open-apply-modal'))
              }}
            >
              <span>Apply now</span>
              <span className="btn-icon">→</span>
            </button>

            <a
              href="mailto:contact@drppodcastseries.com?subject=Dr.%20P%20Podcast%20Guest%20Inquiry"
              className="drp-contact-link"
            >
              ✉ contact@drppodcastseries.com
            </a>
          </div>
        </div>

        <h2 className="hd">Coming up</h2>
        <div style={{ margin: '24px 0 60px' }}>
          {upcoming.length === 0 && <p className="note">New sessions will be listed here as soon as they're scheduled.</p>}
          {upcoming.map((u) => (
            <div className="sess" key={u.t}>
              <time>{u.d}</time>
              {E[u.i].img && <img className="av" src={E[u.i].img} alt="" loading="lazy" />}
              <div style={{ flex: 1 }}>
                <b>{u.t}</b><br />
                <small>{E[u.i].g} · {u.k}</small>
              </div>
              <RemindButton />
              <button className="rm" onClick={() => onProfile(u.i)}>Profile</button>
            </div>
          ))}
        </div>

        <h2 className="hd" style={{ marginBottom: 14 }}>Good to know</h2>
        {FAQ.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
        <div style={{ marginTop: 34 }}>
          <button
            type="button"
            className="btn gold"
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
    </section>
  )
}
