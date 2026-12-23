import { useEffect } from 'react'
import { getProduct } from '../data/products.js'
import { useShop } from '../context/ShopContext.jsx'
import { money } from '../utils/money.js'
import './CartDrawer.css'

const FREE_SHIPPING = 60

function CartDrawer() {
  const { cart, count, subtotal, setQty, removeLine, cartOpen, closeCart, openCheckout, openProduct } = useShop()

  useEffect(() => {
    if (!cartOpen) return
    const onKey = (e) => e.key === 'Escape' && closeCart()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [cartOpen, closeCart])

  const left = Math.max(0, FREE_SHIPPING - subtotal)

  return (
    <div className={`cart ${cartOpen ? 'is-open' : ''}`} aria-hidden={!cartOpen}>
      <div className="cart__backdrop" onClick={closeCart} />

      <aside className="cart__panel" role="dialog" aria-modal="true" aria-label="Your bag">
        <header className="cart__head">
          <h2>Your bag ({count})</h2>
          <button className="cart__close" onClick={closeCart} aria-label="Close bag">×</button>
        </header>

        {cart.length === 0 ? (
          <div className="cart__empty">
            <p>Your bag is empty.</p>
            <button className="cart__btn" onClick={closeCart}>Continue shopping</button>
          </div>
        ) : (
          <>
            <div className="cart__ship">
              {left > 0 ? (
                <>You’re <strong>{money(left)}</strong> away from free delivery</>
              ) : (
                <>You’ve unlocked <strong>free delivery</strong></>
              )}
              <div className="cart__bar">
                <span style={{ width: `${Math.min(100, (subtotal / FREE_SHIPPING) * 100)}%` }} />
              </div>
            </div>

            <ul className="cart__lines">
              {cart.map((line) => {
                const product = getProduct(line.id)
                return (
                  <li key={line.key} className="cart__line">
                    <button
                      className="cart__thumb"
                      onClick={() => {
                        closeCart()
                        openProduct(line.id)
                      }}
                      aria-label={`View ${product.name}`}
                    >
                      <img src={product.image} alt="" />
                    </button>
                    <div className="cart__meta">
                      <p className="cart__name">{product.name}</p>
                      <p className="cart__size">{line.size}</p>
                      <div className="qty qty--sm">
                        <button onClick={() => setQty(line.key, line.qty - 1)} aria-label="Less">−</button>
                        <span>{line.qty}</span>
                        <button onClick={() => setQty(line.key, line.qty + 1)} aria-label="More">+</button>
                      </div>
                    </div>
                    <div className="cart__right">
                      <p className="cart__price">{money(line.price * line.qty)}</p>
                      <button className="cart__remove" onClick={() => removeLine(line.key)}>Remove</button>
                    </div>
                  </li>
                )
              })}
            </ul>

            <footer className="cart__foot">
              <div className="cart__row">
                <span>Subtotal</span>
                <strong>{money(subtotal)}</strong>
              </div>
              <p className="cart__hint">Delivery calculated at checkout</p>
              <button className="cart__btn" onClick={openCheckout}>Checkout</button>
            </footer>
          </>
        )}
      </aside>
    </div>
  )
}

export default CartDrawer
