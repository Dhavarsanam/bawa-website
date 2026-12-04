import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Products, { QuickView } from './components/Products'
import Cart from './components/Cart'
import Search from './components/Search'
import ProductPage from './components/ProductPage'
import Booking from './components/Booking'
import StoreMap from './components/StoreMap'
import { Marquee, Features, Categories, Tailoring, Stats, Offer, Reviews, Footer } from './components/Sections'
import useReveal from './hooks/useReveal'
import { PRODUCTS, SHOP, productHref } from './data/shop'

// Each header menu item is its own page, selected by the URL hash.
const PAGES = ['home', 'categories', 'shop', 'tailoring', 'contact']
const readPage = () => {
  const id = window.location.hash.slice(1)
  if (PRODUCTS.some((p) => productHref(p) === `#${id}`)) return id
  return PAGES.includes(id) ? id : 'home'
}

// Remembers state across page reloads (browser only, no backend).
function useStored(key, initial) {
  const [value, setValue] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? initial } catch { return initial }
  })
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* storage unavailable */ }
  }, [key, value])
  return [value, setValue]
}

export default function App() {
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('All')
  const [bag, setBag] = useStored('bawa-bag', [])
  const [wishlist, setWishlist] = useStored('bawa-wishlist', [])
  const [bagOpen, setBagOpen] = useState(false)
  const [viewing, setViewing] = useState(null)
  const [searching, setSearching] = useState(false)
  const [toast, setToast] = useState({ text: '', show: false })
  const [showTop, setShowTop] = useState(false)

  const [page, setPage] = useState(readPage)

  useEffect(() => {
    const onChange = () => setPage(readPage())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  // Every page opens at the top.
  useLayoutEffect(() => { window.scrollTo(0, 0) }, [page])

  useReveal(page)

  const product = PRODUCTS.find((p) => productHref(p) === `#${page}`)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1300)
    const onScroll = () => setShowTop(window.scrollY > 700)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { clearTimeout(t); window.removeEventListener('scroll', onScroll) }
  }, [])

  useEffect(() => {
    if (!toast.show) return
    const t = setTimeout(() => setToast((x) => ({ ...x, show: false })), 2400)
    return () => clearTimeout(t)
  }, [toast])

  useEffect(() => {
    document.body.style.overflow = bagOpen || viewing || searching ? 'hidden' : ''
  }, [bagOpen, viewing, searching])

  const addToBag = (product, size) => {
    setBag((items) => items.some((i) => i.id === product.id && i.size === size)
      ? items.map((i) => (i.id === product.id && i.size === size ? { ...i, qty: i.qty + 1 } : i))
      : [...items, { ...product, size, qty: 1 }])
    setToast({ text: `${product.name} added to bag`, show: true })
  }

  const changeQty = (item, delta) =>
    setBag((items) => items
      .map((i) => (i.id === item.id && i.size === item.size ? { ...i, qty: i.qty + delta } : i))
      .filter((i) => i.qty > 0))

  const toggleWish = (id) => setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]))

  const showWishlist = () => {
    setFilter('Wishlist')
    window.location.hash = 'shop'
  }

  const closeBag = useCallback(() => setBagOpen(false), [])
  const closeView = useCallback(() => setViewing(null), [])
  const closeSearch = useCallback(() => setSearching(false), [])

  return (
    <>
      <div className={`preloader ${loading ? '' : 'done'}`} aria-hidden="true">
        <div>{SHOP.name}</div><span />
      </div>
      <Navbar page={product ? 'shop' : page} onSearch={() => setSearching(true)} bagCount={bag.reduce((n, i) => n + i.qty, 0)} wishCount={wishlist.length} onBag={() => setBagOpen(true)} onWishlist={showWishlist} />
      <main key={page} className={`page page-${product ? 'product' : page}`}>
        {product && <ProductPage product={product} saved={wishlist.includes(product.id)} onWish={toggleWish} onAdd={addToBag} />}
        {page === 'home' && (
          <>
            <Hero />
            <Marquee />
            <Features />
            <Stats />
            <Reviews />
            <Offer />
          </>
        )}
        {page === 'categories' && <Categories onSelect={setFilter} />}
        {page === 'shop' && <Products filter={filter} setFilter={setFilter} wishlist={wishlist} onWish={toggleWish} onView={setViewing} />}
        {page === 'tailoring' && <><Tailoring /><Booking /></>}
        {page === 'contact' && <><StoreMap /><Footer /></>}
      </main>
      <Cart open={bagOpen} items={bag} onClose={closeBag} onQty={changeQty} />
      {searching && <Search onClose={closeSearch} onPick={(p) => { setSearching(false); window.location.hash = productHref(p) }} />}
      {viewing && <QuickView product={viewing} onClose={closeView} onAdd={addToBag} />}
      <div className={`toast-pop ${toast.show ? 'show' : ''}`} role="status"><i className="bi bi-check2-circle" /> {toast.text}</div>
      <a className="fab whatsapp" href={`https://wa.me/${SHOP.whatsapp}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><i className="bi bi-whatsapp" /></a>
      <button className={`fab to-top ${showTop ? 'show' : ''}`} onClick={() => window.scrollTo({ top: 0 })} aria-label="Back to top"><i className="bi bi-arrow-up" /></button>
    </>
  )
}
