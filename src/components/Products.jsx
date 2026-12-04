import { useEffect, useState } from 'react'
import { PRODUCTS, img, inr, off, productHref, sizesOf } from '../data/shop'
import { Heading } from './Sections'
import SizeGuide from './SizeGuide'

const FILTERS = ['All', 'Formal', 'Shirts', 'Casual', 'Ethnic', 'Accessories', 'Wishlist']

export default function Products({ filter, setFilter, wishlist, onWish, onView }) {
  const [showAll, setShowAll] = useState(false)
  const list = PRODUCTS.filter((p) =>
    filter === 'All' || (filter === 'Wishlist' ? wishlist.includes(p.id) : p.category === filter))
  const visible = filter === 'All' && !showAll ? list.slice(0, 8) : list

  return (
    <section id="shop" className="section tinted">
      <div className="container">
        <Heading kicker="New Season" title="The" accent="Collection" />
        <div className="filters reveal">
          {FILTERS.map((f) => (
            <button key={f} className={filter === f ? 'active' : ''} onClick={() => setFilter(f)} aria-pressed={filter === f}>{f}</button>
          ))}
        </div>
        {visible.length === 0 && <p className="text-center muted">Tap the heart on any piece to save it here.</p>}
        <div className="row g-3 g-lg-4" key={filter}>
          {visible.map((p, i) => {
            const saved = wishlist.includes(p.id)
            return (
              <div className="col-6 col-lg-3 pop-in" style={{ '--d': `${(i % 4) * 90}ms` }} key={p.id}>
                <article className="product">
                  <div className="product-media shimmer">
                    <a className="media-btn" href={productHref(p)} aria-label={`View ${p.name}`}>
                      <img src={img(p.image, 600, 750)} alt={p.name} loading="lazy" />
                      {p.alt && <img className="alt" src={img(p.alt, 600, 750)} alt="" loading="lazy" />}
                    </a>
                    {p.badge && <span className="badge-tag">{p.badge}</span>}
                    <button className={`wish ${saved ? 'on' : ''}`} onClick={() => onWish(p.id)} aria-label={`Save ${p.name} to wishlist`} aria-pressed={saved}>
                      <i className={`bi ${saved ? 'bi-heart-fill' : 'bi-heart'}`} />
                    </button>
                    <button className="quick-add" onClick={() => onView(p)} aria-label={`Add ${p.name} to bag`}><i className="bi bi-plus-lg" /> <span>Add to Bag</span></button>
                  </div>
                  <small>{p.category}</small>
                  <h3><a href={productHref(p)}>{p.name}</a></h3>
                  <p className="price">{inr(p.price)} <del>{inr(p.mrp)}</del> <span>{off(p)}% off</span></p>
                </article>
              </div>
            )
          })}
        </div>
        {filter === 'All' && (
          <div className="text-center mt-5">
            <button className="btn btn-dark-outline" onClick={() => setShowAll(!showAll)}>{showAll ? 'Show Less' : 'View All Products'}</button>
          </div>
        )}
      </div>
    </section>
  )
}

export function QuickView({ product, onClose, onAdd }) {
  const sizes = sizesOf(product)
  const [size, setSize] = useState(sizes.length === 1 ? sizes[0] : '')

  const [guide, setGuide] = useState(false)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="overlay center" onClick={onClose}>
      <div className="quickview" role="dialog" aria-modal="true" aria-label={product.name} onClick={(e) => e.stopPropagation()}>
        <button className="close-x" onClick={onClose} aria-label="Close" autoFocus><i className="bi bi-x-lg" /></button>
        <img src={img(product.image, 700, 875)} alt={product.name} />
        <div className="qv-body">
          <p className="kicker">{product.category}</p>
          <h3>{product.name}</h3>
          <p className="price">{inr(product.price)} <del>{inr(product.mrp)}</del> <span>{off(product)}% off</span></p>
          <p className="muted">Premium quality, carefully finished and designed for all-day comfort. Free alterations in store.</p>
          <div className="d-flex justify-content-between align-items-end">
            <h4>Select Size</h4>
            {sizes.length > 1 && <button className="guide-link" onClick={() => setGuide(!guide)} aria-expanded={guide}><i className="bi bi-rulers" /> Size guide</button>}
          </div>
          {guide && <SizeGuide sizes={sizes} />}
          <div className="sizes">
            {sizes.map((s) => <button key={s} className={size === s ? 'active' : ''} onClick={() => setSize(s)} aria-pressed={size === s}>{s}</button>)}
          </div>
          <button className="btn btn-accent w-100" disabled={!size} onClick={() => { onAdd(product, size); onClose() }}>
            {size ? 'Add to Bag' : 'Choose a size'}
          </button>
        </div>
      </div>
    </div>
  )
}
