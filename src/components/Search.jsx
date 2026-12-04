import { useEffect, useState } from 'react'
import { PRODUCTS, img, inr } from '../data/shop'

export default function Search({ onClose, onPick }) {
  const [query, setQuery] = useState('')
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const results = PRODUCTS.filter((p) => words.every((w) => `${p.name} ${p.category}`.toLowerCase().includes(w)))

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="overlay search-layer" onClick={onClose}>
      <div className="search-box" role="dialog" aria-modal="true" aria-label="Search products" onClick={(e) => e.stopPropagation()}>
        <div className="search-field">
          <i className="bi bi-search" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search shirts, suits, watches…" aria-label="Search products" autoFocus />
          <button onClick={onClose} aria-label="Close search"><i className="bi bi-x-lg" /></button>
        </div>
        <div className="search-results">
          {results.length === 0 && <p className="muted text-center py-4 m-0">No products found for “{query}”.</p>}
          {results.map((p) => (
            <button key={p.id} className="result" onClick={() => onPick(p)}>
              <img src={img(p.image, 120, 150)} alt="" />
              <span><b>{p.name}</b><small>{p.category}</small></span>
              <strong>{inr(p.price)}</strong>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
