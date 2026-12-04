import { useEffect, useState } from 'react'
import { SLIDES, img } from '../data/shop'

export default function Hero() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const t = setTimeout(() => setIndex((index + 1) % SLIDES.length), 6500)
    return () => clearTimeout(t)
  }, [index])

  const slide = SLIDES[index]

  return (
    <section id="home" className="hero">
      {SLIDES.map((s, i) => (
        <div key={s.image} className={`hero-bg ${i === index ? 'active' : ''}`} style={{ backgroundImage: `url(${img(s.image, 1800)})` }} />
      ))}
      <div className="hero-shade" />
      <div className="container hero-content">
        <div key={index} className="hero-copy">
          <p className="kicker">{slide.kicker}</p>
          <h1>{slide.title}<br /><em>{slide.accent}</em></h1>
          <p className="lead">{slide.text}</p>
          <div className="d-flex flex-wrap gap-3">
            <a href="#shop" className="btn btn-accent">Shop the Collection <i className="bi bi-arrow-right" /></a>
            <a href="#contact" className="btn btn-ghost">Visit Store</a>
          </div>
        </div>
      </div>
      <div className="container hero-dots">
        {SLIDES.map((s, i) => (
          <button key={s.image} className={i === index ? 'active' : ''} onClick={() => setIndex(i)} aria-label={`Slide ${i + 1}`}>
            <span>0{i + 1}</span><i />
          </button>
        ))}
      </div>
    </section>
  )
}
