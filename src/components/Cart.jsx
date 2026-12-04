import { useEffect } from 'react'
import { SHOP, img, inr } from '../data/shop'

export default function Cart({ open, items, onClose, onQty }) {
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0)
  const message = [
    `Hi ${SHOP.name} ${SHOP.tagline}, I would like to order:`,
    ...items.map((i) => `• ${i.name} (Size ${i.size}) × ${i.qty} — ${inr(i.price * i.qty)}`),
    `Total: ${inr(total)}`,
  ].join('\n')

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <>
      <div className={`overlay fade-layer ${open ? 'show' : ''}`} onClick={onClose} />
      <aside className={`drawer ${open ? 'show' : ''}`} aria-label="Shopping bag" inert={!open}>
        <div className="drawer-head">
          <h3>Your Bag</h3>
          <button className="close-x static" onClick={onClose} aria-label="Close bag"><i className="bi bi-x-lg" /></button>
        </div>
        <div className="drawer-body">
          {items.length === 0 && (
            <div className="empty">
              <i className="bi bi-bag" />
              <p>Your bag is empty.</p>
              <a href="#shop" className="btn btn-dark-outline" onClick={onClose}>Start Shopping</a>
            </div>
          )}
          {items.map((i) => (
            <div className="line" key={i.id + i.size}>
              <img src={img(i.image, 160, 200)} alt="" />
              <div className="flex-grow-1">
                <b>{i.name}</b>
                <small>Size {i.size}</small>
                <div className="qty">
                  <button onClick={() => onQty(i, -1)} aria-label="Decrease quantity">−</button>
                  <span>{i.qty}</span>
                  <button onClick={() => onQty(i, 1)} aria-label="Increase quantity">+</button>
                </div>
              </div>
              <div className="text-end">
                <b>{inr(i.price * i.qty)}</b>
                <button className="remove" onClick={() => onQty(i, -i.qty)}>Remove</button>
              </div>
            </div>
          ))}
        </div>
        {items.length > 0 && (
          <div className="drawer-foot">
            <div className="d-flex justify-content-between mb-3"><span>Subtotal</span><b>{inr(total)}</b></div>
            <a className="btn btn-accent w-100" href={`https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer">
              <i className="bi bi-whatsapp" /> Order on WhatsApp
            </a>
          </div>
        )}
      </aside>
    </>
  )
}
