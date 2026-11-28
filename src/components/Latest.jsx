import { E, CREDITS } from '../data.js'
import Reveal from './Reveal.jsx'
import controlRoomWebp from '../img/podcast-control-room.webp'

const promoVideo = '/media/Podcast-promo.MP4'

export default function Latest() {
  return (
    <section className="paper" id="latest">
      <Reveal className="ruled">
        <small>Latest episode trailer</small>
        <div className="rules"><h2 className="d">{E[0].n}</h2></div>
        <div className="arrow">↓</div>
      </Reveal>

      <Reveal className="trailer has-video" data-c="Play">
        <div className="trailer-video-wrap">
          <video 
            src={promoVideo} 
            controls 
            playsInline 
            preload="metadata"
            className="trailer-video" 
          />
        </div>
      </Reveal>

      <Reveal className="credits">
        <div className="pic" style={{ background: '#0b0f0d' }}>
          <img src={controlRoomWebp} alt="Podcast audio control booth mixing desk" className="pic-img" loading="lazy" />
          <div className="pic-overlay" />
          <b className="d">Sound &amp;<br />Control</b>
        </div>
        <div className="cg">{CREDITS.map(([r, n]) => <div className="cell" key={r}><small>{r}</small><b>{n}</b></div>)}</div>
      </Reveal>
    </section>
  )
}
