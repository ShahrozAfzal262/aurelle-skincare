import { useEffect, useState } from 'react'
import { getProduct } from '../data/products.js'
import { useShop } from '../context/ShopContext.jsx'
import { money } from '../utils/money.js'
import './ProductModal.css'

function ProductModal() {
  const { viewing, closeProduct } = useShop()
  const product = viewing ? getProduct(viewing) : null

  useEffect(() => {
    if (!product) return
    const onKey = (e) => e.key === 'Escape' && closeProduct()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [product, closeProduct])

  if (!product) return null
  // key resets size + quantity whenever a different product opens
  return <ProductDetail key={product.id} product={product} onClose={closeProduct} />
}

function ProductDetail({ product, onClose }) {
  const { addToCart } = useShop()
  const [size, setSize] = useState(product.sizes[0])
  const [qty, setQty] = useState(1)

  return (
    <div className="pmodal" role="dialog" aria-modal="true" aria-label={product.name}>
      <div className="pmodal__backdrop" onClick={onClose} />

      <div className="pmodal__panel">
        <button className="pmodal__close" onClick={onClose} aria-label="Close" autoFocus>
          ×
        </button>

        <div className="pmodal__image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="pmodal__info">
          <span className="pmodal__category">{product.category}</span>
          <h2 className="pmodal__name">{product.name}</h2>
          <p className="pmodal__tagline">{product.tagline}</p>

          <div className="pmodal__rating">
            <span className="pmodal__stars">★★★★★</span>
            {product.rating} · {product.reviews.toLocaleString()} reviews
          </div>

          <p className="pmodal__price">{money(size.price)}</p>
          <p className="pmodal__desc">{product.description}</p>

          <div className="pmodal__block">
            <span className="pmodal__label">Size</span>
            <div className="pmodal__sizes">
              {product.sizes.map((s) => (
                <button
                  key={s.label}
                  className={`pmodal__size ${s.label === size.label ? 'is-active' : ''}`}
                  onClick={() => setSize(s)}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div className="pmodal__block">
            <span className="pmodal__label">Key ingredients</span>
            <ul className="pmodal__ingredients">
              {product.ingredients.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>

          <div className="pmodal__buy">
            <div className="qty">
              <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Less">−</button>
              <span>{qty}</span>
              <button onClick={() => setQty(qty + 1)} aria-label="More">+</button>
            </div>
            <button className="pmodal__add" onClick={() => addToCart(product.id, size, qty)}>
              Add to cart · {money(size.price * qty)}
            </button>
          </div>

          <p className="pmodal__note">Free delivery on orders over $60 · 30-day returns</p>
        </div>
      </div>
    </div>
  )
}

export default ProductModal
