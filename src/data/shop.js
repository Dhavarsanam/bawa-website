// Shop details — change these to your real information.
export const SHOP = {
  name: 'BAWA',
  tagline: 'Mens Wear',
  phone: '+91 00000 00000',
  whatsapp: '910000000000', // country code + number, digits only
  email: 'hello@example.com',
  address: 'Your Shop Address, Your City, Tamil Nadu',
  mapQuery: 'Chennai, Tamil Nadu', // your shop name + address as Google Maps knows it
  hours: 'Mon – Sun · 10:00 AM – 9:30 PM',
}

// "photoId|y|zoom" zooms into the garment (y: 0 = top, 1 = bottom), keeping faces out of frame.
export const img = (id, w = 800, h) => {
  const [photo, y, zoom] = id.split('|')
  return `https://images.unsplash.com/photo-${photo}?auto=format&fit=crop&q=80&w=${w}${h ? `&h=${h}` : ''}${y ? `&crop=focalpoint&fp-x=.5&fp-y=${y}&fp-z=${zoom}` : ''}`
}

export const inr = (n) => '₹' + n.toLocaleString('en-IN')

export const off = (p) => Math.round((1 - p.price / p.mrp) * 100)

export const productHref = (p) => `#product-${p.id}`

export const sizesOf = (p) => p.sizes ?? ['S', 'M', 'L', 'XL', 'XXL']

export const SLIDES = [
  { image: '1507679799987-c73779587ccf', kicker: 'Welcome to Bawa Mens Wear', title: 'Tailored for', accent: 'Confidence', text: 'Sharp suits and blazers cut to move with you — from boardroom to reception.' },
  { image: '1593030761757-71fae45fa0e7', kicker: 'Wedding & Festive Collection', title: 'Own the', accent: 'Occasion', text: 'Statement pieces for the days that deserve your very best.' },
  { image: '1441984904996-e0b6ba687e04', kicker: 'Visit the Store', title: 'Style that', accent: 'Defines You', text: 'Feel the fabric, find your fit, and let our stylists complete the look.' },
]

export const CATEGORIES = [
  { name: 'Suits & Formals', filter: 'Formal', image: '1594938298603-c8148c4dae35' },
  { name: 'Shirts', filter: 'Shirts', image: '1602810318383-e386cc2a3ccf' },
  { name: 'Casual Wear', filter: 'Casual', image: '1591047139829-d91aecb6caea' },
  { name: 'Festive & Ethnic', filter: 'Ethnic', image: '1727835523545-70ee992b5763|.62|1.9' },
  { name: 'Accessories', filter: 'Accessories', image: '1614252235316-8c857d38b5f4' },
]

// Sample products and prices — replace with your own stock.
export const PRODUCTS = [
  { id: 1, name: 'Royal Check Three-Piece', category: 'Formal', price: 8999, mrp: 11999, image: '1594938298603-c8148c4dae35', badge: 'Bestseller' },
  { id: 2, name: 'Oxford White Shirt', category: 'Shirts', price: 1499, mrp: 1999, image: '1598033129183-c4f50c736f10', badge: 'New' },
  { id: 3, name: 'Essential Crew Tee', category: 'Casual', price: 699, mrp: 999, image: '1521572163474-6864f9cf17ab' },
  { id: 4, name: 'Heritage Leather Jacket', category: 'Casual', price: 5499, mrp: 6999, image: '1551028719-00167b16eac5', badge: 'Limited' },
  { id: 5, name: 'Indigo Selvedge Denim', category: 'Casual', price: 2299, mrp: 2999, image: '1542272604-787c3835535d' },
  { id: 6, name: 'Rust Bomber Jacket', category: 'Casual', price: 2999, mrp: 3999, image: '1591047139829-d91aecb6caea', badge: 'New' },
  { id: 7, name: 'Classic Tan Derby', category: 'Accessories', price: 3499, mrp: 4499, image: '1614252235316-8c857d38b5f4', sizes: ['7', '8', '9', '10'] },
  { id: 8, name: 'Minimalist Dial Watch', category: 'Accessories', price: 4299, mrp: 5499, image: '1524592094714-0f0654e20314', sizes: ['Free'] },
  { id: 9, name: 'Blue Printed Shirt', category: 'Shirts', price: 1799, mrp: 2299, image: '1596755094514-f87e34085b2c' },
  { id: 10, name: 'Premium Shirt Trio', category: 'Shirts', price: 3299, mrp: 4497, image: '1602810318383-e386cc2a3ccf', badge: 'Combo' },
  { id: 11, name: 'Khaki Stretch Chinos', category: 'Casual', price: 1699, mrp: 2199, image: '1473966968600-fa801b869a1a', sizes: ['30', '32', '34', '36', '38'] },
  { id: 12, name: 'Navy Everyday Backpack', category: 'Accessories', price: 1999, mrp: 2599, image: '1553062407-98eeb64c6a62', sizes: ['Free'] },
  { id: 13, name: 'Pista Green Festive Kurta', category: 'Ethnic', price: 1899, mrp: 2499, image: '1727835523545-70ee992b5763|.62|1.9', badge: 'New' },
  { id: 14, name: 'Maroon Long Kurta', category: 'Ethnic', price: 1799, mrp: 2399, image: '1628250521470-28c1fc54616c|.62|1.9', badge: 'Bestseller' },
  { id: 15, name: 'Royal Blue Kurta Set', category: 'Ethnic', price: 2499, mrp: 3199, image: '1770359993283-a2c2f386584e|.62|1.9' },
  { id: 17, name: 'Black Kurta with Waistcoat', category: 'Ethnic', price: 3499, mrp: 4499, image: '1710242350089-65eef7e49364|.62|1.9', badge: 'Limited' },
  { id: 18, name: 'White Kurta Pyjama Set', category: 'Ethnic', price: 2199, mrp: 2899, image: '1734418053756-aad1c16d3558|.62|1.9' },
  { id: 19, name: 'Lemon Yellow Short Kurta', category: 'Ethnic', price: 1499, mrp: 1999, image: '1701365676249-9d7ab5022dec|.76|2' },
  { id: 20, name: 'Classic White Long Kurta', category: 'Ethnic', price: 1699, mrp: 2199, image: '1734418040900-e964f84e8abb|.62|1.9' },
  { id: 21, name: 'Ivory Occasion Kurta', category: 'Ethnic', price: 1999, mrp: 2599, image: '1734418038517-ffc3a6a6751f|.62|1.9' },
  { id: 16, name: 'Navy Business Suit', category: 'Formal', price: 7499, mrp: 9499, image: '1507679799987-c73779587ccf' },
]

// Sample reviews — replace with real customer feedback before going live.
export const REVIEWS = [
  { name: 'Sample Customer A', role: 'Wedding shopping', text: 'The fitting was spot on and the fabric felt truly premium. The team helped me put together the whole look.' },
  { name: 'Sample Customer B', role: 'Office wear', text: 'Shirts hold their shape and colour wash after wash. My go-to place for formals.' },
  { name: 'Sample Customer C', role: 'Casual wear', text: 'Great collection, honest pricing and quick alterations. Very happy with the service.' },
]
