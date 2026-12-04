import { SHOP } from '../data/shop'

export default function StoreMap() {
  const query = encodeURIComponent(SHOP.mapQuery)
  return (
    <section className="store-map">
      <iframe title="Store location map" src={`https://www.google.com/maps?q=${query}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      <div className="map-card">
        <p className="kicker">Visit our store</p>
        <p className="mb-1">{SHOP.address}</p>
        <p className="muted">{SHOP.hours}</p>
        <a className="btn btn-accent" href={`https://www.google.com/maps/dir/?api=1&destination=${query}`} target="_blank" rel="noreferrer"><i className="bi bi-geo-alt" /> Get Directions</a>
      </div>
    </section>
  )
}
