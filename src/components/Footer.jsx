import { useState } from 'react'
import './Footer.css'

const YEAR = new Date().getFullYear()

const columns = [
  { title: 'Shop', links: ['Serums', 'Moisturizers', 'Cleansers', 'Face Oils', 'Gift Sets'] },
  { title: 'Help', links: ['Shipping & Delivery', 'Returns', 'Track Order', 'FAQs', 'Contact Us'] },
  { title: 'About', links: ['Our Story', 'Ingredients', 'Sustainability', 'Journal'] },
]

function Footer() {
  const [email, setEmail] = useState('')
  const [joined, setJoined] = useState(false)

  const join = (e) => {
    e.preventDefault()
    if (/^\S+@\S+\.\S+$/.test(email)) setJoined(true)
  }

  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__brand">
          <span className="footer__logo">AURELLE</span>
          <p>Slow, botanical skincare made in small batches, for skin that feels like itself again.</p>

          {joined ? (
            <p className="footer__thanks">Thank you! You’re on the list.</p>
          ) : (
            <form className="footer__form" onSubmit={join}>
              <input
                type="email"
                placeholder="Your email"
                aria-label="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit">Subscribe</button>
            </form>
          )}
          <small>Get 10% off your first order and gentle skincare tips.</small>
        </div>

        {columns.map((col) => (
          <nav key={col.title} className="footer__col" aria-label={col.title}>
            <h4>{col.title}</h4>
            <ul>
              {col.links.map((l) => (
                <li key={l}><a href="#">{l}</a></li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="footer__bottom">
        <span>© {YEAR} Aurelle. All rights reserved.</span>
        <div className="footer__social">
          <a href="#" aria-label="Instagram">
            <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" /></svg>
          </a>
          <a href="#" aria-label="Facebook">
            <svg viewBox="0 0 24 24"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8Z" /></svg>
          </a>
          <a href="#" aria-label="TikTok">
            <svg viewBox="0 0 24 24"><path d="M14 3v11.5a3.5 3.5 0 1 1-3-3.46" /><path d="M14 3c.5 2.5 2.5 4.5 5 5" /></svg>
          </a>
        </div>
        <div className="footer__legal">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
