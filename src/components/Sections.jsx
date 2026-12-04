import { useEffect, useRef, useState } from 'react'
import { CATEGORIES, REVIEWS, SHOP, img } from '../data/shop'

export function Heading({ kicker, title, accent, text }) {
  return (
    <div className="section-head reveal">
      <p className="kicker">{kicker}</p>
      <h2>{title} <em>{accent}</em></h2>
      {text && <p className="sub">{text}</p>}
    </div>
  )
}

export function Marquee() {
  const words = ['Suits', 'Shirts', 'Ethnic Wear', 'Denim', 'Jackets', 'Footwear', 'Accessories', 'Custom Tailoring']
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((n) => words.map((w) => <span key={n + w}>{w}<i className="bi bi-diamond-fill" /></span>))}
      </div>
    </div>
  )
}

export function Features() {
  const items = [
    ['bi-gem', 'Premium Fabrics', 'Hand-picked cottons, linens and wool blends.'],
    ['bi-scissors', 'Free Alterations', 'A perfect fit on every garment you buy.'],
    ['bi-arrow-repeat', 'Easy Exchange', '7-day hassle-free exchange in store.'],
    ['bi-whatsapp', 'WhatsApp Orders', 'Send your bag and we confirm on chat.'],
  ]
  return (
    <section className="features">
      <div className="container">
        <div className="row g-4">
          {items.map(([icon, title, text], i) => (
            <div className="col-6 col-lg-3 reveal" style={{ '--d': `${i * 100}ms` }} key={title}>
              <div className="feature">
                <i className={`bi ${icon}`} />
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Categories({ onSelect }) {
  return (
    <section id="categories" className="section">
      <div className="container">
        <Heading kicker="Shop by Category" title="Curated for every" accent="gentleman" />
        <div className="row g-3 g-lg-4 justify-content-center">
          {CATEGORIES.map((c, i) => (
            <div className="col-6 col-lg reveal" style={{ '--d': `${i * 120}ms` }} key={c.name}>
              <a href="#shop" className={`category shimmer ${i % 2 ? 'offset' : ''}`} onClick={() => onSelect(c.filter)}>
                <img src={img(c.image, 600, 800)} alt="" loading="lazy" />
                <div className="category-label">
                  <h3>{c.name}</h3>
                  <span>Explore <i className="bi bi-arrow-right" /></span>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Tailoring() {
  const steps = [
    ['01', 'Consult', 'Tell us the occasion and your style.'],
    ['02', 'Measure', 'Precise measurements by our master tailor.'],
    ['03', 'Craft & Fit', 'Stitched, trialled and finished to perfection.'],
  ]
  return (
    <section id="tailoring" className="section dark-band">
      <div className="container">
        <div className="row align-items-center gy-5 gx-lg-5">
          <div className="col-lg-6 reveal">
            <div className="photo-frame">
              <img src={img('1593030761757-71fae45fa0e7', 900, 1000)} alt="Coordinated shirt, jeans, blazer and shoes" loading="lazy" />
            </div>
          </div>
          <div className="col-lg-6">
            <Heading kicker="Made to Measure" title="A fit that is" accent="only yours" text="Choose your fabric, collar, cuffs and cut. We take care of the rest." />
            {steps.map(([n, title, text], i) => (
              <div className="step reveal" style={{ '--d': `${i * 120}ms` }} key={n}>
                <span>{n}</span>
                <div><h3>{title}</h3><p>{text}</p></div>
              </div>
            ))}
            <div className="mt-4 reveal">
              <button className="btn btn-accent" onClick={() => document.querySelector('.booking').scrollIntoView()}>
                Book an Appointment <i className="bi bi-arrow-down" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Counter({ to, suffix }) {
  const ref = useRef(null)
  const [value, setValue] = useState(0)

  useEffect(() => {
    let frame
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const tick = (now) => {
        const p = Math.max(0, Math.min((now - start) / 1600, 1))
        setValue(Math.round(to * (1 - Math.pow(1 - p, 3))))
        if (p < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    })
    io.observe(ref.current)
    return () => { io.disconnect(); cancelAnimationFrame(frame) }
  }, [to])

  return <strong ref={ref}>{value.toLocaleString('en-IN')}{suffix}</strong>
}

export function Stats() {
  // Sample figures — update with your shop's real numbers.
  const stats = [[10, '+', 'Years of Style'], [5000, '+', 'Happy Customers'], [800, '+', 'Designs in Store'], [100, '%', 'Fit Assurance']]
  return (
    <section className="stats">
      <div className="container">
        <div className="row g-4 text-center">
          {stats.map(([to, suffix, label]) => (
            <div className="col-6 col-lg-3" key={label}><Counter to={to} suffix={suffix} /><span>{label}</span></div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Time left until the coming Sunday midnight.
function countdown() {
  const now = new Date()
  const end = new Date(now)
  end.setDate(now.getDate() + ((7 - now.getDay()) % 7))
  end.setHours(23, 59, 59, 999)
  const s = Math.floor((end - now) / 1000)
  return { Days: Math.floor(s / 86400), Hours: Math.floor(s / 3600) % 24, Mins: Math.floor(s / 60) % 60, Secs: s % 60 }
}

export function Offer() {
  const [left, setLeft] = useState(countdown)

  useEffect(() => {
    const t = setInterval(() => setLeft(countdown()), 1000)
    return () => clearInterval(t)
  }, [])

  return (
    <section className="offer" style={{ backgroundImage: `url(${img('1602810318383-e386cc2a3ccf', 1800)})` }}>
      <div className="container text-center reveal">
        <p className="kicker">Festive Season Offer</p>
        <h2>Flat <em>20% Off</em> on Casuals</h2>
        <div className="countdown">
          {Object.entries(left).map(([label, v]) => (
            <div key={label}><b>{String(v).padStart(2, '0')}</b><span>{label}</span></div>
          ))}
        </div>
        <a href="#shop" className="btn btn-accent">Grab the Offer <i className="bi bi-arrow-right" /></a>
      </div>
    </section>
  )
}

export function Reviews() {
  return (
    <section className="section">
      <div className="container">
        <Heading kicker="Client Stories" title="Worn with" accent="pride" />
        <div className="row g-4">
          {REVIEWS.map((r, i) => (
            <div className="col-md-4 reveal" style={{ '--d': `${i * 120}ms` }} key={r.name}>
              <figure className="review">
                <div className="stars" role="img" aria-label="5 out of 5 stars">{[...Array(5)].map((_, n) => <i key={n} className="bi bi-star-fill" />)}</div>
                <blockquote>“{r.text}”</blockquote>
                <figcaption><span>{r.name.slice(-1)}</span><div><b>{r.name}</b><small>{r.role}</small></div></figcaption>
              </figure>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  const [joined, setJoined] = useState(false)
  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="newsletter reveal">
          <div>
            <h2>Join the <em>inner circle</em></h2>
            <p>New arrivals and private offers, first to you.</p>
          </div>
          {joined ? (
            <p className="joined" role="status"><i className="bi bi-check-circle" /> Thank you for joining!</p>
          ) : (
            // Frontend only: connect this form to an email service to actually collect addresses.
            <form onSubmit={(e) => { e.preventDefault(); setJoined(true) }}>
              <input type="email" required placeholder="Your email address" aria-label="Email address" />
              <button className="btn btn-accent" type="submit">Subscribe</button>
            </form>
          )}
        </div>
        <div className="row g-4 py-5">
          <div className="col-lg-4">
            <a href="#home" className="brand">{SHOP.name}<span>{SHOP.tagline}</span></a>
            <p className="mt-3">Premium menswear crafted for confidence. Dress well, live well.</p>
            <div className="socials">
              {['instagram', 'facebook', 'youtube'].map((s) => <a key={s} href="#contact" aria-label={s}><i className={`bi bi-${s}`} /></a>)}
              <a href={`https://wa.me/${SHOP.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"><i className="bi bi-whatsapp" /></a>
            </div>
          </div>
          <div className="col-6 col-lg-2">
            <h4>Explore</h4>
            <a href="#categories">Categories</a><a href="#shop">Shop</a><a href="#tailoring">Tailoring</a>
          </div>
          <div className="col-lg-3">
            <h4>Visit Us</h4>
            <p><i className="bi bi-geo-alt" /> {SHOP.address}</p>
            <p><i className="bi bi-clock" /> {SHOP.hours}</p>
          </div>
          <div className="col-lg-3">
            <h4>Contact</h4>
            <a href={`tel:${SHOP.phone.replace(/\s/g, '')}`}><i className="bi bi-telephone" /> {SHOP.phone}</a>
            <a href={`mailto:${SHOP.email}`}><i className="bi bi-envelope" /> {SHOP.email}</a>
          </div>
        </div>
        <p className="copyright">© {new Date().getFullYear()} {SHOP.name} {SHOP.tagline}. All rights reserved.</p>
      </div>
    </footer>
  )
}
