import { useEffect, useRef } from 'react'
import './EventPodcastPage.css'
import { CalendlyInline, CALENDLY_BASE } from './CalendlyModal.jsx'

const TOPICS_UP = [
  {
    num: '01',
    title: 'Business & Enterprise',
    desc: 'Entrepreneurship, innovation, leadership and growth.',
    img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=700&q=75',
    a: 'var(--cyan)',
    b: 'var(--vio)',
    icon: <path d="M4 26h24M7 26V14M14 26V8M21 26V16M28 26V4" />,
  },
  {
    num: '03',
    title: 'Science & Technology',
    desc: 'Research, AI and future possibilities.',
    img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=75',
    a: 'var(--mag)',
    b: 'var(--cyan)',
    icon: (
      <>
        <rect x="9" y="9" width="14" height="14" rx="2" />
        <path d="M13 3v6M19 3v6M13 23v6M19 23v6M3 13h6M3 19h6M23 13h6M23 19h6" />
      </>
    ),
  },
  {
    num: '05',
    title: 'Arts & Culture',
    desc: 'Creativity, heritage and expression.',
    img: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=700&q=75',
    a: 'var(--mag)',
    b: 'var(--cyan)',
    icon: (
      <>
        <path d="M16 4c-7 0-12 4.5-12 10 0 4 3 5 5 5 2.5 0 2.5 2 2.5 3 0 2.5 2 6 5.5 6 6 0 11-5 11-12S23 4 16 4z" />
        <circle cx="10" cy="12" r="1.3" />
        <circle cx="16" cy="9" r="1.3" />
        <circle cx="22" cy="12" r="1.3" />
      </>
    ),
  },
  {
    num: '07',
    title: 'Personal Growth',
    desc: 'Purpose, motivation and life experiences.',
    img: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=700&q=75',
    a: 'var(--cyan)',
    b: 'var(--mag)',
    icon: (
      <>
        <path d="M4 27 16 5l12 22" />
        <path d="M10 27l6-11 6 11M16 5v-2" />
      </>
    ),
  },
]

const TOPICS_DOWN = [
  {
    num: '02',
    title: 'Education & Research',
    desc: 'Academic excellence, discoveries and learning.',
    img: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=700&q=75',
    a: 'var(--vio)',
    b: 'var(--mag)',
    icon: (
      <>
        <path d="M2 12 16 5l14 7-14 7z" />
        <path d="M8 15v7c0 2 4 4 8 4s8-2 8-4v-7" />
      </>
    ),
  },
  {
    num: '04',
    title: 'Women & Leadership',
    desc: 'Empowerment, equality and influence.',
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=700&q=75&crop=faces,top',
    imgStyle: { objectPosition: 'center 20%' },
    a: 'var(--cyan)',
    b: 'var(--mag)',
    icon: (
      <>
        <circle cx="16" cy="12" r="6" />
        <path d="M16 18v10M11 24h10" />
      </>
    ),
  },
  {
    num: '06',
    title: 'Health & Well-being',
    desc: 'Healthcare, resilience and human well-being.',
    img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=700&q=75',
    a: 'var(--vio)',
    b: 'var(--cyan)',
    icon: (
      <>
        <path d="M16 27S4 19.5 4 11.5A6.5 6.5 0 0 1 16 8a6.5 6.5 0 0 1 12 3.5C28 19.5 16 27 16 27z" />
        <path d="M8 16h5l2-4 3 7 2-3h4" />
      </>
    ),
  },
  {
    num: '08',
    title: 'Society & Impact',
    desc: 'Community, relationships and social change.',
    img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=700&q=75',
    a: 'var(--mag)',
    b: 'var(--vio)',
    icon: (
      <>
        <circle cx="16" cy="16" r="12" />
        <path d="M4 16h24M16 4c-4 4-4 20 0 24M16 4c4 4 4 20 0 24" />
      </>
    ),
  },
]

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

function TopicCard({ item, hidden = false }) {
  return (
    <li
      className="tp-card"
      style={{ '--a': item.a, '--b': item.b }}
      aria-hidden={hidden ? 'true' : undefined}
    >
      <img
        src={item.img}
        style={item.imgStyle}
        alt=""
        loading="lazy"
        onError={(e) => e.currentTarget.remove()}
      />
      <div className="tp-top">
        <span className="tp-n">{item.num}</span>
        <svg
          className="tp-ico"
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {item.icon}
        </svg>
      </div>
      <div className="tp-info">
        <h3>{item.title}</h3>
        <p>{item.desc}</p>
        <span className="tp-bar" />
      </div>
    </li>
  )
}

export default function EventPodcastPage({ onNavigate, onOpenApply }) {
  const rootRef = useRef(null)
  const svgRef = useRef(null)
  const frontRef = useRef(null)
  const depthRef = useRef(null)
  const bpTrackRef = useRef(null)
  const tpCopyRef = useRef(null)
  const tpViewRef = useRef(null)
  const exInRef = useRef(null)
  const ctaRef = useRef(null)

  // Document title sync
  useEffect(() => {
    const prevTitle = document.title
    document.title = 'DR.P Podcasts — A New Beginning'
    return () => {
      document.title = prevTitle
    }
  }, [])

  // 1. Hero 3D extrusion, mobile viewBox, SMIL reset & desktop mouse parallax
  useEffect(() => {
    const svg = svgRef.current
    const front = frontRef.current
    const depth = depthRef.current
    if (!svg || !front || !depth) return

    const reduce = window.matchMedia('(prefers-reduced-motion:reduce)').matches

    // Reset SVG SMIL timeline on mount so animations always play from 0s
    try {
      if (typeof svg.setCurrentTime === 'function') svg.setCurrentTime(0)
    } catch {
      // ignore if unsupported
    }

    // Build 3D extrusion behind front text
    depth.innerHTML = ''
    const N = window.matchMedia('(max-width:700px)').matches ? 10 : 18
    for (let i = N; i >= 1; i--) {
      const t = front.cloneNode(true)
      t.removeAttribute('id')
      t.setAttribute('transform', `translate(${i * 1.5},${-i * 1.1})`)
      t.setAttribute('stroke-width', '1.6')
      t.setAttribute('stroke', 'url(#edgeG)')
      t.setAttribute('fill', '#0a0626')
      t.setAttribute('opacity', (0.35 + 0.65 * (1 - i / N)).toFixed(2))
      t.setAttribute('aria-hidden', 'true')
      depth.appendChild(t)
    }

    if (reduce) {
      svg.querySelectorAll('mask rect').forEach((r) => {
        const a = r.querySelector('animate')
        if (a) {
          r.setAttribute('width', a.getAttribute('to') || '1000')
          a.remove()
        }
      })
    }

    const fit = () => {
      const m = window.matchMedia('(max-width:700px)').matches
      svg.setAttribute('viewBox', m ? '255 70 1190 740' : '0 0 1672 941')
    }
    fit()
    window.addEventListener('resize', fit)

    let onMouseMove = null
    if (!reduce && !window.matchMedia('(max-width:700px)').matches) {
      const layers = svg.querySelectorAll('.px')
      onMouseMove = (e) => {
        const x = e.clientX / window.innerWidth - 0.5
        const y = e.clientY / window.innerHeight - 0.5
        layers.forEach((l) => {
          const d = +l.dataset.d
          l.style.transform = `translate(${x * d}px,${y * d * 0.6}px)`
        })
      }
      window.addEventListener('mousemove', onMouseMove)
    }

    return () => {
      window.removeEventListener('resize', fit)
      if (onMouseMove) window.removeEventListener('mousemove', onMouseMove)
      depth.innerHTML = ''
    }
  }, [])

  // 2. Blueprints section reveals, scroll-linked line & image parallax
  useEffect(() => {
    const root = rootRef.current
    const track = bpTrackRef.current
    if (!root || !track) return

    const reduce = window.matchMedia('(prefers-reduced-motion:reduce)').matches
    const els = root.querySelectorAll('.drp-bp [data-reveal]')

    let io = null
    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'))
    } else {
      io = new IntersectionObserver(
        (list) => {
          list.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add('in')
              io.unobserve(en.target)
            }
          })
        },
        { threshold: 0.3, rootMargin: '0px 0px -8% 0px' }
      )
      els.forEach((el) => io.observe(el))
    }

    if (reduce) {
      return () => io?.disconnect()
    }

    let cur = 0
    let tgt = 0
    let rafId = 0
    const imgs = [...root.querySelectorAll('.bp-ph img')]

    const measure = () => {
      const r = track.getBoundingClientRect()
      const mid = window.innerHeight * 0.55
      tgt = Math.max(0, Math.min(1, (mid - r.top) / r.height))
    }

    window.addEventListener('scroll', measure, { passive: true })
    window.addEventListener('resize', measure)
    measure()

    const loop = () => {
      cur += (tgt - cur) * 0.08
      track.style.setProperty('--p', cur.toFixed(4))
      if (window.innerWidth > 860) {
        imgs.forEach((im) => {
          if (!im.parentNode) return
          const r = im.parentNode.getBoundingClientRect()
          im.style.setProperty('--iy', (((r.top + r.height / 2) / window.innerHeight - 0.5) * -28).toFixed(1) + 'px')
        })
      }
      rafId = requestAnimationFrame(loop)
    }
    rafId = requestAnimationFrame(loop)

    return () => {
      io?.disconnect()
      window.removeEventListener('scroll', measure)
      window.removeEventListener('resize', measure)
      cancelAnimationFrame(rafId)
    }
  }, [])

  // 4. Topics section reveal + pause marquee off-screen
  useEffect(() => {
    const copy = tpCopyRef.current
    const view = tpViewRef.current
    if (!copy || !view) return

    const reduce = window.matchMedia('(prefers-reduced-motion:reduce)').matches
    if (reduce || !('IntersectionObserver' in window)) {
      copy.classList.add('in')
      view.classList.add('in')
      return
    }

    const ioCopy = new IntersectionObserver(
      (list) => {
        list.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('in')
        })
      },
      { threshold: 0.25 }
    )
    ioCopy.observe(copy)

    const ioView = new IntersectionObserver(
      (list) => {
        list.forEach((e) => {
          if (e.isIntersecting) view.classList.add('in', 'run')
          else view.classList.remove('run')
        })
      },
      { threshold: 0.15 }
    )
    ioView.observe(view)

    return () => {
      ioCopy.disconnect()
      ioView.disconnect()
    }
  }, [])

  // 5. Experience + Pricing: stats counter, 3D paper-calendar flip, price countdown
  useEffect(() => {
    const root = exInRef.current
    if (!root) return

    let cancelled = false
    const reduce = window.matchMedia('(prefers-reduced-motion:reduce)').matches
    const pad = (n) => (n < 10 ? '0' + n : '' + n)
    const fmtPrice = (n) => (n >= 1000 ? n.toLocaleString('en-US') : '' + n)
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
    const rnd = () => {
      const d = 1 + ((Math.random() * 27) | 0)
      return [MONTHS[(Math.random() * 12) | 0], `${d}\u2013${d + 1}`]
    }
    const setPage = (pg, p) => {
      const mo = pg.querySelector('.ex-mo')
      const dy = pg.querySelector('.ex-dy')
      if (mo) mo.textContent = p[0]
      if (dy) dy.textContent = p[1]
    }
    const makeDiv = (c) => {
      const d = document.createElement('div')
      d.className = c
      return d
    }

    const count = (el) => {
      const to = +el.dataset.count
      let t0 = null
      el.textContent = pad(0)
      const step = (t) => {
        if (cancelled) return
        if (!t0) t0 = t
        const p = Math.min((t - t0) / 1700, 1)
        const e = 1 - Math.pow(1 - p, 4)
        el.textContent = pad(Math.round(to * e))
        if (p < 1) requestAnimationFrame(step)
      }
      requestAnimationFrame(step)
    }

    const buildCal = (card) => {
      if (card.querySelector('.ex-cal')) return null
      const mo = card.querySelector('.ex-mo')
      const dy = card.querySelector('.ex-dy')
      if (!mo || !dy) return null
      const fin = [mo.textContent, dy.textContent]
      const cal = makeDiv('ex-cal')
      const base = makeDiv('pg base')
      const shade = makeDiv('shade')
      mo.parentNode.insertBefore(cal, mo)
      cal.appendChild(base)
      base.appendChild(mo)
      base.appendChild(dy)
      base.appendChild(shade)
      cal.setAttribute('role', 'img')
      cal.setAttribute('aria-label', `${fin.join(' ')}, 2027`)

      const flap = makeDiv('flap')
      const front = base.cloneNode(true)
      const back = makeDiv('pg back')
      const frontShade = front.querySelector('.shade')
      if (frontShade) front.removeChild(frontShade)
      front.className = 'pg face'
      back.className = 'pg face back'
      flap.appendChild(front)
      flap.appendChild(back)
      cal.appendChild(flap)
      ;[base, front, back].forEach((n) => n.setAttribute('aria-hidden', 'true'))
      return { cal, base, front, flap, shade, fin }
    }

    const flipCard = async (c, start) => {
      if (!c) return
      const durs = [300, 300, 340, 420, 520, 740]
      const pages = [rnd()]
      for (let i = 0; i < durs.length - 1; i++) pages.push(rnd())
      pages.push(c.fin)
      setPage(c.base, pages[0])
      setPage(c.front, pages[0])
      await sleep(start)
      if (cancelled) return
      for (let k = 0; k < durs.length; k++) {
        if (cancelled) return
        setPage(c.base, pages[k + 1])
        const opts = { duration: durs[k], easing: 'cubic-bezier(.55,.05,.35,1)', fill: 'forwards' }
        c.shade.animate([{ opacity: 0.55 }, { opacity: 0 }], opts)
        const an = c.flap.animate(
          [
            { transform: 'rotateX(0deg)', opacity: 1, offset: 0 },
            { opacity: 1, offset: 0.72 },
            { transform: 'rotateX(-180deg)', opacity: 0, offset: 1 },
          ],
          opts
        )
        try {
          await an.finished
        } catch {
          return
        }
        if (cancelled) return
        setPage(c.front, pages[k + 1])
        an.cancel()
        await sleep(30)
      }
      if (!cancelled) {
        c.flap.style.display = 'none'
        c.cal.classList.add('done')
      }
    }

    const rollDates = (block) => {
      block.querySelectorAll('.ex-date').forEach((card, ci) => {
        const built = buildCal(card)
        if (built) flipCard(built, 500 + ci * 420)
      })
    }

    const dropPrice = (block) => {
      const el = block.querySelector('.ex-val')
      if (!el) return
      const from = +el.dataset.from
      const to = +el.dataset.to
      const big = el.parentNode
      el.textContent = fmtPrice(from)
      setTimeout(() => {
        if (cancelled) return
        let t0 = null
        const dur = 1550
        const step = (t) => {
          if (cancelled) return
          if (!t0) t0 = t
          const p = Math.min((t - t0) / dur, 1)
          const e = 1 - Math.pow(1 - p, 3.5)
          el.textContent = fmtPrice(Math.round(from - (from - to) * e))
          if (p < 1) requestAnimationFrame(step)
          else {
            el.textContent = fmtPrice(to)
            big.classList.add('land')
          }
        }
        requestAnimationFrame(step)
      }, 450)
    }

    const blocks = [...root.children]
    if (reduce || !('IntersectionObserver' in window)) {
      blocks.forEach((b) => b.classList.add('in'))
      return
    }

    const priceEl = root.querySelector('.ex-val')
    if (priceEl) priceEl.textContent = fmtPrice(+priceEl.dataset.from)

    const io = new IntersectionObserver(
      (list) => {
        list.forEach((e) => {
          if (!e.isIntersecting) return
          const b = e.target
          io.unobserve(b)
          b.classList.add('in')
          if (b.classList.contains('ex-stats')) b.querySelectorAll('[data-count]').forEach(count)
          if (b.classList.contains('ex-dates')) rollDates(b)
          if (b.classList.contains('ex-offer')) dropPrice(b)
        })
      },
      { threshold: 0.2 }
    )
    blocks.forEach((b) => io.observe(b))

    return () => {
      cancelled = true
      io.disconnect()
    }
  }, [])

  // 6. Closing CTA reveal
  useEffect(() => {
    const s = ctaRef.current
    if (!s) return
    const reduce = window.matchMedia('(prefers-reduced-motion:reduce)').matches
    if (reduce || !('IntersectionObserver' in window)) {
      s.classList.add('in')
      return
    }
    const io = new IntersectionObserver(
      (list) => {
        if (list[0].isIntersecting) {
          s.classList.add('in')
          io.disconnect()
        }
      },
      { threshold: 0.05 }
    )
    io.observe(s)
    return () => io.disconnect()
  }, [])

  const goRegister = (e) => {
    e.preventDefault()
    if (typeof onNavigate === 'function') {
      onNavigate('register')
    } else if (typeof onOpenApply === 'function') {
      onOpenApply()
    }
  }

  return (
    <div className="event-podcast-page" ref={rootRef}>
      {/* HERO */}
      <section className="drp-hero" aria-label="DR.P Podcasts — A New Beginning">
        <div className="drp-bg" role="img" aria-label="Podcast studio overlooking mountains at sunset" />
        <div className="drp-shade" />

        <div className="drp-stage">
          <div className="drp-svg-wrap">
            <svg
              className="drp-svg"
              id="drpSvg"
              ref={svgRef}
              viewBox="0 0 1672 941"
              preserveAspectRatio="xMidYMid meet"
              role="group"
            >
            <title>VWS Series presents DR.P — A New Beginning — Podcasts</title>
            <defs>
              <linearGradient id="edgeG" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#8a4dff" />
                <stop offset=".45" stopColor="#27e6ff" />
                <stop offset="1" stopColor="#d23cff" />
              </linearGradient>
              <linearGradient id="gridG" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#2ff0ff" />
                <stop offset=".5" stopColor="#7a5cff" />
                <stop offset="1" stopColor="#e040ff" />
              </linearGradient>
              <pattern id="gridP" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(0)">
                <path d="M26 0H0V26" fill="none" stroke="url(#gridG)" strokeWidth="1.6" />
              </pattern>
              <mask id="m1" maskUnits="userSpaceOnUse" x="300" y="150" width="1300" height="700">
                <rect x="300" y="150" width="0" height="700" fill="#fff">
                  <animate
                    attributeName="width"
                    from="0"
                    to="760"
                    begin="3s"
                    dur="1.1s"
                    calcMode="spline"
                    keySplines=".4 0 .2 1"
                    keyTimes="0;1"
                    fill="freeze"
                  />
                </rect>
              </mask>
              <mask id="m2" maskUnits="userSpaceOnUse" x="300" y="150" width="1300" height="700">
                <rect x="300" y="150" width="0" height="700" fill="#fff">
                  <animate
                    attributeName="width"
                    from="0"
                    to="1000"
                    begin="3.9s"
                    dur="1.5s"
                    calcMode="spline"
                    keySplines=".4 0 .2 1"
                    keyTimes="0;1"
                    fill="freeze"
                  />
                </rect>
              </mask>
            </defs>

            {/* top lines */}
            <g className="px" data-d="6">
              <text className="small a vws" x="836" y="138" fontSize="42" letterSpacing="27">
                VWS SERIES
              </text>
              <text className="small a pres" x="836" y="182" fontSize="25" letterSpacing="17">
                PRESENTS
              </text>
            </g>

            {/* DR.P */}
            <g className="px" data-d="14">
              <g className="letters neon" id="drpGroup">
                <g id="depth" ref={depthRef} />
                <text
                  id="front"
                  ref={frontRef}
                  className="big"
                  x="315"
                  y="635"
                  fontSize="560"
                  textLength="1090"
                  lengthAdjust="spacingAndGlyphs"
                  fill="#080522"
                  stroke="url(#edgeG)"
                  strokeWidth="3"
                  strokeLinejoin="round"
                >
                  DR.P
                </text>
                <text
                  className="big grid"
                  x="315"
                  y="635"
                  fontSize="560"
                  textLength="1090"
                  lengthAdjust="spacingAndGlyphs"
                  fill="url(#gridP)"
                  opacity=".85"
                  aria-hidden="true"
                >
                  DR.P
                </text>
                <text
                  className="big edge"
                  x="315"
                  y="635"
                  fontSize="560"
                  textLength="1090"
                  lengthAdjust="spacingAndGlyphs"
                  fill="none"
                  stroke="url(#edgeG)"
                  strokeWidth="4"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  DR.P
                </text>
              </g>
            </g>

            {/* A New Beginning */}
            <g className="px" data-d="26">
              <g transform="translate(35,70)">
                <g className="glow" transform="rotate(-7 925 560)">
                  <g mask="url(#m1)">
                    <text className="script" x="590" y="520" fontSize="210" textLength="420" lengthAdjust="spacingAndGlyphs">
                      A New
                    </text>
                  </g>
                  <g mask="url(#m2)">
                    <text className="script" x="690" y="640" fontSize="210" textLength="560" lengthAdjust="spacingAndGlyphs">
                      Beginning
                    </text>
                  </g>
                  <path
                    className="flourish"
                    pathLength="1"
                    d="M668 692 C760 650 900 625 1040 612 S1260 575 1332 556"
                  />
                </g>
              </g>
            </g>

            {/* PODCASTS */}
            <g className="px" data-d="6">
              <text className="pod-txt a pod" x="836" y="732" fontSize="40" letterSpacing="62">
                PODCASTS
              </text>
            </g>
          </svg>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="drp-about in" id="about" aria-labelledby="about-title">
        <div className="da-bg" aria-hidden="true" />

        <div className="da-wrap">
          <div className="da-stack">
            <p className="da-eyebrow">
              <i aria-hidden="true" />
              <span>The Idea Behind the Conversation</span>
            </p>

            <h2 className="da-title" id="about-title">
              <span className="da-line"><span>More Than</span></span>
              <span className="da-line"><span>a Podcast.</span></span>
              <span className="da-script">
                <b>A Portrait of a Life.</b>
                <svg viewBox="0 0 600 20" preserveAspectRatio="none" aria-hidden="true">
                  <path pathLength="1" vectorEffect="non-scaling-stroke" d="M2 14 C120 4 260 12 380 8 S540 4 598 2" />
                </svg>
              </span>
            </h2>

            <div className="da-copy">
              <p className="da-p">
                Presented by Virtual World Summit, Dr.P Podcast Series is an international platform created to celebrate the stories behind people, their experiences, their transformations and their achievements.
              </p>
              <p className="da-p">
                We look beyond titles and accomplishments to discover the human journey behind every individual. From early dreams to defining moments and present-day wisdom, every conversation offers a new perspective.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE + PRICING */}
      <section className="drp-ex" id="experience" aria-labelledby="ex-title">
        <div className="ex-in" ref={exInRef} data-reveal>
          <div className="ex-dates">
            <p className="ex-k ex-rv">Dr.P Podcast Sessions · 2027</p>
            <h3 className="ex-dh ex-rv" style={{ '--d': '.1s' }}>
              Reserve Your <em>Podcast Session.</em>
            </h3>
            <p className="ex-dsub ex-rv" style={{ '--d': '.2s' }}>
              Every Dr.P Podcast session is hosted virtually. Select the dates that suit your schedule.
            </p>
            <div className="ex-dgrid">
              <article className="ex-date ex-rv" style={{ '--d': '.12s' }}>
                <span className="ex-sn">Session 01</span>
                <span className="ex-mo">February</span>
                <span className="ex-dy">10–11</span>
                <span className="ex-yr">2027</span>
                <span className="ex-vt">Virtual Podcast</span>
              </article>
              <article className="ex-date ex-rv" style={{ '--d': '.24s' }}>
                <span className="ex-sn">Session 02</span>
                <span className="ex-mo">April</span>
                <span className="ex-dy">22–23</span>
                <span className="ex-yr">2027</span>
                <span className="ex-vt">Virtual Podcast</span>
              </article>
              <article className="ex-date ex-rv" style={{ '--d': '.36s' }}>
                <span className="ex-sn">Session 03</span>
                <span className="ex-mo">July</span>
                <span className="ex-dy">14–15</span>
                <span className="ex-yr">2027</span>
                <span className="ex-vt">Virtual Podcast</span>
              </article>
              <article className="ex-date ex-rv" style={{ '--d': '.48s' }}>
                <span className="ex-sn">Session 04</span>
                <span className="ex-mo">October</span>
                <span className="ex-dy">21–22</span>
                <span className="ex-yr">2027</span>
                <span className="ex-vt">Virtual Podcast</span>
              </article>
            </div>
          </div>

          <div className="ex-offer ex-rv" style={{ '--d': '.2s' }}>
            <div className="ex-og">
              <div>
                <h3>
                  Your Podcast Registration <em>Includes Conference Access.</em>
                </h3>
                <p className="ex-lead">
                  Register for the Dr.P Virtual Podcast and receive complimentary access to one virtual conference and one in-person conference of your choice from our 2027 global series.
                </p>
                <div className="ex-incl">
                  <div>
                    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="3" y="6" width="26" height="17" rx="2" />
                      <path d="M11 28h10M16 23v5" />
                    </svg>
                    <span>
                      One Virtual Conference
                      <small>Attend online, from anywhere</small>
                    </span>
                  </div>
                  <div>
                    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M16 29s9-8.2 9-15a9 9 0 0 0-18 0c0 6.8 9 15 9 15z" />
                      <circle cx="16" cy="14" r="3.2" />
                    </svg>
                    <span>
                      One In-Person Conference
                      <small>Choose your destination</small>
                    </span>
                  </div>
                </div>
                <p className="ex-dest-k">In-Person Destinations</p>
                <ul className="ex-dest" aria-label="In-person conference destinations">
                  <li>Paris</li>
                  <li>New York</li>
                  <li>Tokyo</li>
                  <li>Toronto</li>
                  <li>Miami</li>
                  <li>Dubai</li>
                </ul>
              </div>
              <div>
                <div className="ex-price">
                  <div className="ex-special">
                    <span className="ex-label">Special Combo Price</span>
                    <span className="ex-big">
                      <sup>$</sup>
                      <span className="ex-val" data-from="1198" data-to="699">699</span>
                    </span>
                  </div>
                  <div className="ex-sub">
                    <div>
                      <span className="ex-label">Regular Price</span>
                      <span className="ex-reg">$1,198</span>
                    </div>
                    <span className="ex-save">Save $499!</span>
                  </div>
                </div>
                <a className="ex-btn" href="/register" onClick={goRegister}>
                  <span>Register for the Podcast</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="ex-head">
            <p className="ex-eyebrow ex-rv"><span>The Podcast Experience</span></p>
            <h2 className="ex-title ex-rv" id="ex-title" style={{ '--d': '.15s' }}>
              A Lifetime of Experiences.<br />
              <span className="ex-script"><b>Captured in 33 Minutes.</b></span>
            </h2>
            <p className="ex-badge ex-rv" style={{ '--d': '.35s' }}>
              100% Virtual Podcast · Recorded Online
            </p>
          </div>

          <div className="ex-stats ex-rv" style={{ '--d': '.5s' }}>
            <div>
              <span className="ex-num" data-count="33">33</span>
              <span className="ex-lab">Minutes</span>
            </div>
            <div>
              <span className="ex-num" data-count="3">03</span>
              <span className="ex-lab">Questions</span>
            </div>
            <div>
              <span className="ex-num" data-count="3">03</span>
              <span className="ex-lab">Video Edits</span>
            </div>
          </div>

          <div className="ex-two">
            <article className="ex-card ex-rv" style={{ '--d': '.2s' }}>
              <p className="ex-k">01 / Online Recording</p>
              <h3>Your Story, Your Space.</h3>
              <p>
                Schedule your online recording at a convenient time after November 20, 2026. Join through Airmeet and share your journey across three thoughtfully structured questions.
              </p>
            </article>
            <article className="ex-card ex-rv" style={{ '--d': '.35s' }}>
              <p className="ex-k">02 / Your Video Collection</p>
              <h3>Your Story, Beautifully Presented.</h3>
              <p>
                Receive three professionally edited video clips, with promotional exposure through our social media and promotional channels.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* BLUEPRINTS */}
      <section className="drp-bp" id="blueprints" aria-labelledby="bp-title">
        <div className="bp-inner">
          <div className="bp-head" data-reveal>
            <p className="bp-eyebrow"><span>Blueprints</span></p>
            <h2 className="bp-title" id="bp-title">
              <span><em>Three Chapters.</em></span>
              <span><em>One Extraordinary Journey.</em></span>
            </h2>
            <p className="bp-sub">A journey through the experiences that make us who we are.</p>
          </div>

          <div className="bp-track" id="bpTrack" ref={bpTrackRef}>
            {/* CHAPTER ONE */}
            <article className="bp-row" data-reveal>
              <figure className="bp-img">
                <div className="bp-ph">
                  <img
                    src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&crop=faces,center&w=900&h=1125&q=80"
                    alt="Childhood — a joyful child outdoors"
                    loading="lazy"
                    onError={(e) => e.currentTarget.remove()}
                  />
                </div>
                <span className="bp-frame" aria-hidden="true" />
              </figure>
              <div className="bp-node" aria-hidden="true"><b /></div>
              <div className="bp-txt">
                <span className="bp-num" aria-hidden="true">01</span>
                <p className="bp-ch">Chapter One</p>
                <h3 className="bp-h">Childhood</h3>
                <p className="bp-tag">The Beginning</p>
                <p className="bp-body">
                  Every life begins with wonder. Before the titles and milestones, there were small rooms, big questions and the people who first believed in us. These early years quietly plant the values, the curiosity and the courage we carry for the rest of our lives.
                </p>
              </div>
            </article>

            {/* CHAPTER TWO */}
            <article className="bp-row rev" data-reveal>
              <figure className="bp-img">
                <div className="bp-ph">
                  <img
                    src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&crop=faces,center&w=900&h=1125&q=80"
                    alt="Teenage — young friends walking together in golden light"
                    loading="lazy"
                    onError={(e) => e.currentTarget.remove()}
                  />
                </div>
                <span className="bp-frame" aria-hidden="true" />
              </figure>
              <div className="bp-node" aria-hidden="true"><b /></div>
              <div className="bp-txt">
                <span className="bp-num" aria-hidden="true">02</span>
                <p className="bp-ch">Chapter Two</p>
                <h3 className="bp-h">Teenage</h3>
                <p className="bp-tag">The Transformation</p>
                <p className="bp-body">
                  Somewhere between who we were and who we hoped to become, everything changes. Doubt meets courage, failure turns into a teacher, and the first real choices begin to shape a voice that is entirely our own.
                </p>
              </div>
            </article>

            {/* CHAPTER THREE */}
            <article className="bp-row" data-reveal>
              <figure className="bp-img">
                <div className="bp-ph">
                  <img
                    src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&crop=faces,top&w=900&h=1125&q=80"
                    alt="Present — confident woman portrait representing experience and legacy"
                    loading="lazy"
                    onError={(e) => e.currentTarget.remove()}
                  />
                </div>
                <span className="bp-frame" aria-hidden="true" />
              </figure>
              <div className="bp-node" aria-hidden="true"><b /></div>
              <div className="bp-txt">
                <span className="bp-num" aria-hidden="true">03</span>
                <p className="bp-ch">Chapter Three</p>
                <h3 className="bp-h">Present</h3>
                <p className="bp-tag">The Legacy</p>
                <p className="bp-body">
                  Today, experience becomes wisdom. The journey is no longer only about arriving, but about what we leave behind: the lessons we pass on, the lives we touch and the stories that keep giving long after they are told.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* TOPICS */}
      <section className="drp-tp" id="topics" aria-labelledby="tp-title">
        <div className="tp-inner">
          <div className="tp-copy" ref={tpCopyRef} data-reveal>
            <p className="tp-eyebrow"><span>A World of Perspectives</span></p>
            <h2 className="tp-title" id="tp-title">
              <span><em>Conversations Without</em></span>
              <span><span className="tp-script"><b>Boundaries.</b></span></span>
            </h2>
            <p className="tp-sub">
              We welcome remarkable individuals from diverse industries and disciplines. Every profession brings a perspective. Every experience adds value.
            </p>
          </div>

          <div className="tp-view" id="tpView" ref={tpViewRef}>
            <ul className="tp-col up">
              {TOPICS_UP.map((item) => (
                <TopicCard key={item.num} item={item} />
              ))}
              {TOPICS_UP.map((item) => (
                <TopicCard key={`${item.num}-dup`} item={item} hidden />
              ))}
            </ul>
            <ul className="tp-col dn">
              {TOPICS_DOWN.map((item) => (
                <TopicCard key={item.num} item={item} />
              ))}
              {TOPICS_DOWN.map((item) => (
                <TopicCard key={`${item.num}-dup`} item={item} hidden />
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CLOSING CTA + SIDE-BY-SIDE CALENDLY BOOKING WIDGET */}
      <section className="drp-cta" id="register" ref={ctaRef} aria-labelledby="cta-title">
        <div className="cta-box cta-split cta-rv">
          <div className="cta-left">
            <h2 className="cta-title" id="cta-title">
              Let the World<br />
              <span className="cta-script"><b>Hear Your Journey.</b></span>
            </h2>
            <p className="cta-sub">
              Share your story on the global Dr.P Podcast Series. Have any doubts? Pick a slot on the right to book a quick discovery call with our team.
            </p>
            <div className="cta-actions">
              <a className="cta-btn" href="/register" onClick={goRegister}>
                <span>Reserve Your Session</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </a>
              <a
                href={CALENDLY_BASE}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-cal-ext"
              >
                <span className="cta-call-dot" aria-hidden="true" />
                <span>Open Full Calendar ↗</span>
              </a>
            </div>
          </div>

          <div className="cta-right" id="book-call">
            <div className="cta-cal-bar">
              <span className="cta-call-dot" aria-hidden="true" />
              <span className="cta-cal-eyebrow">Have Doubts? Book a Quick Call</span>
            </div>
            <CalendlyInline theme="event" compact />
          </div>
        </div>
      </section>
    </div>
  )
}
