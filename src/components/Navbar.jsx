import { useEffect, useRef, useState } from 'react'
import { products } from '../data/products.js'
import { useShop } from '../context/ShopContext.jsx'
import { money } from '../utils/money.js'
import './Navbar.css'

const MENUS = [
  {
    label: 'Shop',
    columns: [
      { title: 'Category', links: ['All Products', 'Serums', 'Moisturizers', 'Cleansers', 'Face Oils', 'Gift Sets'] },
      { title: 'Skin concern', links: ['Dryness', 'Sensitivity', 'Dullness', 'Breakouts', 'Fine Lines'] },
    ],
    featured: products[0].id,
  },
  {
    label: 'Rituals',
    columns: [
      { title: 'Daily rituals', links: ['Morning Ritual', 'Evening Ritual', 'Weekly Reset'] },
      { title: 'Get help', links: ['Find Your Ritual', 'Free Skin Consultation', 'Skin Type Guide'] },
    ],
    featured: products[1].id,
  },
  {
    label: 'Our Story',
    columns: [
      { title: 'About Aurelle', links: ['Our Story', 'Ingredients', 'How It’s Made', 'Sustainability'] },
      { title: 'Read', links: ['Journal', 'Reviews', 'Press'] },
    ],
    featured: products[2].id,
  },
]

function Navbar() {
  const { count, openCart, openProduct } = useShop()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [menu, setMenu] = useState(null) // label of the open dropdown
  const navRef = useRef(null)
  const closeTimer = useRef(null)

  // close dropdown on outside click / Escape
  useEffect(() => {
    if (!menu) return
    const onDown = (e) => !navRef.current?.contains(e.target) && setMenu(null)
    const onKey = (e) => e.key === 'Escape' && setMenu(null)
    document.addEventListener('pointerdown', onDown)
    window.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      window.removeEventListener('keydown', onKey)
    }
  }, [menu])

  const hoverOpen = (label) => {
    clearTimeout(closeTimer.current)
    if (window.matchMedia('(hover: hover)').matches) setMenu(label)
  }
  const hoverClose = () => {
    closeTimer.current = setTimeout(() => setMenu(null), 150)
  }

  const featuredClick = (id) => {
    setMenu(null)
    setMobileOpen(false)
    openProduct(id)
  }

  return (
    <header className="nav" ref={navRef}>
      <a href="#" className="nav__logo">AURELLE</a>

      <nav className={`nav__links ${mobileOpen ? 'is-open' : ''}`} aria-label="Main">
        {MENUS.map((m) => {
          const open = menu === m.label
          const featured = products.find((p) => p.id === m.featured)
          return (
            <div
              key={m.label}
              className={`nav__item ${open ? 'is-open' : ''}`}
              onMouseEnter={() => hoverOpen(m.label)}
              onMouseLeave={hoverClose}
            >
              <button
                className="nav__trigger"
                aria-expanded={open}
                onClick={() => setMenu(open ? null : m.label)}
              >
                {m.label}
                <svg viewBox="0 0 24 24" className="nav__chev"><path d="m6 9 6 6 6-6" /></svg>
              </button>

              <div className="mega" onMouseEnter={() => hoverOpen(m.label)}>
                <div className="mega__inner">
                  {m.columns.map((col) => (
                    <div key={col.title} className="mega__col">
                      <h4>{col.title}</h4>
                      <ul>
                        {col.links.map((l) => (
                          <li key={l}>
                            <a href="#" onClick={() => { setMenu(null); setMobileOpen(false) }}>{l}</a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}

                  <button className="mega__feature" onClick={() => featuredClick(featured.id)}>
                    <span className="mega__img"><img src={featured.image} alt="" /></span>
                    <span className="mega__tag">Featured</span>
                    <strong>{featured.name}</strong>
                    <span>{money(featured.price)} · View details →</span>
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </nav>

      <div className="nav__actions">
        <button aria-label="Wishlist">
          <svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" /></svg>
        </button>
        <button aria-label={`Bag, ${count} items`} className="nav__cart" onClick={openCart}>
          <svg viewBox="0 0 24 24"><path d="M3 4h2l2.2 10.5a1 1 0 0 0 1 .8h8.6a1 1 0 0 0 1-.8L19.5 8H6.2" /><circle cx="9" cy="19" r="1.2" /><circle cx="17" cy="19" r="1.2" /></svg>
          {count > 0 && <span className="nav__count">{count}</span>}
        </button>
        <button aria-label="Account">
          <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" /><path d="M5 21c1.2-3.6 3.8-5.5 7-5.5s5.8 1.9 7 5.5" /></svg>
        </button>
        <button
          className="nav__menu"
          aria-label="Menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <svg viewBox="0 0 24 24"><path d="M4 8h16M4 16h16" /></svg>
        </button>
      </div>
    </header>
  )
}

export default Navbar
