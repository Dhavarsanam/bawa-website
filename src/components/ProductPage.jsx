import { useState } from 'react'
import { PRODUCTS, img, inr, off, productHref, sizesOf } from '../data/shop'
import SizeGuide from './SizeGuide'

// Sample fabric and care text — replace with the real details of each product.
const DETAILS = {
  Formal: ['Wool blend suiting', 'Dry clean only'],
  Shirts: ['Breathable cotton', 'Machine wash cold, iron medium'],
  Casual: ['Durable everyday fabric', 'Gentle wash with similar colours'],
  Ethnic: ['Soft cotton blend', 'Gentle hand wash, dry in shade'],
  Accessories: ['Selected premium material', 'Wipe clean with a soft cloth'],
}

// Which products complete the look for each category (product ids).
const LOOKS = { Formal: [2, 7, 8], Shirts: [11, 7, 8], Casual: [11, 12, 8], Ethnic: [7, 8], Accessories: [2, 11] }

const startSize = (p) => (sizesOf(p).length === 1 ? sizesOf(p)[0] : '')

export default function ProductPage({ product, saved, onWish, onAdd }) {
  const views = [
    product.image,
    product.alt,
    `${product.image.split('|')[0]}|${product.image.includes('|') ? '.62|3' : '.5|2'}`,
  ].filter(Boolean)
  const [view, setView] = useState(views[0])
  const [zoom, setZoom] = useState(null)
  const [size, setSize] = useState(startSize(product))
  const [guide, setGuide] = useState(false)

  const [fabric, care] = DETAILS[product.category]
  const look = LOOKS[product.category].map((id) => PRODUCTS.find((p) => p.id === id)).filter((p) => p && p.id !== product.id).slice(0, 2)
  const similar = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)

  const [picked, setPicked] = useState(look.map((p) => p.id))
  const [lookSizes, setLookSizes] = useState(Object.fromEntries(look.map((p) => [p.id, startSize(p)])))
  const chosen = look.filter((p) => picked.includes(p.id))
  const lookReady = size && chosen.every((p) => lookSizes[p.id])
  const lookTotal = chosen.reduce((sum, p) => sum + p.price, product.price)

  const move = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    setZoom(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`)
  }

  return (
    <section className="section pdp">
      <div className="container">
        <nav className="crumbs" aria-label="Breadcrumb"><a href="#home">Home</a><i className="bi bi-chevron-right" /><a href="#shop">Shop</a><i className="bi bi-chevron-right" /><span>{product.name}</span></nav>
        <div className="row g-4 g-lg-5">
          <div className="col-lg-6">
            <div className="pdp-main shimmer" onPointerMove={move} onPointerLeave={() => setZoom(null)}>
              <img key={view} src={img(view, 900, 1125)} alt={product.name} style={zoom ? { transform: 'scale(1.9)', transformOrigin: zoom } : undefined} />
            </div>
            <div className="thumbs">
              {views.map((v, i) => (
                <button key={v} className={v === view ? 'active' : ''} onClick={() => setView(v)} aria-label={`View photo ${i + 1}`}>
                  <img src={img(v, 160, 200)} alt="" />
                </button>
              ))}
            </div>
          </div>
          <div className="col-lg-6">
            <p className="kicker">{product.category}</p>
            <h1>{product.name}</h1>
            <p className="price pdp-price">{inr(product.price)} <del>{inr(product.mrp)}</del> <span>{off(product)}% off</span></p>
            <div className="d-flex justify-content-between align-items-end mt-4">
              <h2 className="label">Select Size</h2>
              {sizesOf(product).length > 1 && <button className="guide-link" onClick={() => setGuide(!guide)} aria-expanded={guide}><i className="bi bi-rulers" /> Size guide</button>}
            </div>
            {guide && <SizeGuide sizes={sizesOf(product)} />}
            <div className="sizes">
              {sizesOf(product).map((s) => <button key={s} className={size === s ? 'active' : ''} onClick={() => setSize(s)} aria-pressed={size === s}>{s}</button>)}
            </div>
            <div className="d-flex gap-2">
              <button className="btn btn-accent flex-grow-1" disabled={!size} onClick={() => onAdd(product, size)}>{size ? 'Add to Bag' : 'Choose a size'}</button>
              <button className="btn btn-dark-outline" onClick={() => onWish(product.id)} aria-label="Save to wishlist" aria-pressed={saved}><i className={`bi ${saved ? 'bi-heart-fill' : 'bi-heart'}`} /></button>
            </div>
            <dl className="specs">
              <div><dt><i className="bi bi-gem" /> Fabric</dt><dd>{fabric}</dd></div>
              <div><dt><i className="bi bi-droplet" /> Wash care</dt><dd>{care}</dd></div>
              <div><dt><i className="bi bi-scissors" /> Alterations</dt><dd>Free in store</dd></div>
              <div><dt><i className="bi bi-arrow-repeat" /> Exchange</dt><dd>Within 7 days in store</dd></div>
            </dl>
          </div>
        </div>

        {look.length > 0 && (
          <div className="look">
            <p className="kicker text-center">Styled together</p>
            <h2 className="text-center mb-4">Complete the <em>look</em></h2>
            <div className="row g-3 justify-content-center">
              {[product, ...look].map((p, i) => (
                <div className="col-4 col-lg-3" key={p.id}>
                  <div className={`look-item ${i && !picked.includes(p.id) ? 'off' : ''}`}>
                    <a href={productHref(p)} className="shimmer"><img src={img(p.image, 400, 500)} alt={p.name} /></a>
                    <label>
                      {i > 0 && <input type="checkbox" checked={picked.includes(p.id)} onChange={() => setPicked((x) => (x.includes(p.id) ? x.filter((id) => id !== p.id) : [...x, p.id]))} />}
                      <b>{p.name}</b>
                    </label>
                    <small>{inr(p.price)}</small>
                    {i === 0 ? <small className="muted">This item · {size || 'choose size above'}</small> : (
                      <select value={lookSizes[p.id]} onChange={(e) => setLookSizes({ ...lookSizes, [p.id]: e.target.value })} aria-label={`Size for ${p.name}`}>
                        <option value="">Size</option>
                        {sizesOf(p).map((s) => <option key={s}>{s}</option>)}
                      </select>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-4">
              <button className="btn btn-accent" disabled={!lookReady || chosen.length === 0} onClick={() => { onAdd(product, size); chosen.forEach((p) => onAdd(p, lookSizes[p.id])) }}>
                {lookReady ? `Add the look · ${inr(lookTotal)}` : 'Choose all sizes'}
              </button>
            </div>
          </div>
        )}

        {similar.length > 0 && (
          <div className="mt-5 pt-4">
            <h2 className="text-center mb-4">You may also <em>like</em></h2>
            <div className="row g-3 g-lg-4 justify-content-center">
              {similar.map((p) => (
                <div className="col-6 col-lg-3" key={p.id}>
                  <a href={productHref(p)} className="similar">
                    <span className="product-media shimmer d-block"><img src={img(p.image, 600, 750)} alt="" loading="lazy" /></span>
                    <b>{p.name}</b>
                    <small>{inr(p.price)}</small>
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
