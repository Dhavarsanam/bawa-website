import { useEffect, useState } from 'react'
import { SHOP } from '../data/shop'

const LINKS = [['home', 'Home'], ['categories', 'Categories'], ['shop', 'Shop'], ['tailoring', 'Tailoring'], ['contact', 'Contact']]

export default function Navbar({ page: active, bagCount, wishCount, onBag, onWishlist, onSearch }) {
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight
      setScrolled(y > 40)
      setProgress(max > 0 ? y / max : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [active])

  return (
    <header className={`site-nav ${scrolled || open || active !== 'home' ? 'scrolled' : ''}`}>
      <div className="progress-line" style={{ transform: `scaleX(${progress})` }} />
      <div className="container d-flex align-items-center justify-content-between nav-inner">
        <a href="#home" className="brand">
          {SHOP.name}<span>{SHOP.tagline}</span>
        </a>
        <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="Main">
          {LINKS.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} onClick={() => { setOpen(false); window.scrollTo(0, 0) }}>{label}</a>
          ))}
        </nav>
        <div className="d-flex align-items-center gap-1">
          <button className="icon-btn" onClick={onSearch} aria-label="Search products">
            <i className="bi bi-search" />
          </button>
          <button className="icon-btn" onClick={onWishlist} aria-label={`Wishlist, ${wishCount} items`}>
            <i className="bi bi-heart" />{wishCount > 0 && <b key={wishCount}>{wishCount}</b>}
          </button>
          <button className="icon-btn" onClick={onBag} aria-label={`Shopping bag, ${bagCount} items`}>
            <i className="bi bi-bag" />{bagCount > 0 && <b key={bagCount}>{bagCount}</b>}
          </button>
          <button className="icon-btn d-lg-none" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
            <i className={`bi ${open ? 'bi-x-lg' : 'bi-list'}`} />
          </button>
        </div>
      </div>
    </header>
  )
}
