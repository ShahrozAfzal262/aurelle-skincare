import { useEffect, useState } from 'react'
import { getProduct } from '../data/products.js'
import { useShop } from '../context/ShopContext.jsx'
import { money } from '../utils/money.js'
import './Checkout.css'

const DELIVERY = [
  { id: 'standard', label: 'Standard delivery', note: '3–5 working days', price: 4.99 },
  { id: 'express', label: 'Express delivery', note: '1–2 working days', price: 9.99 },
]
const FREE_SHIPPING = 60

const EMPTY = { email: '', firstName: '', lastName: '', phone: '', address: '', city: '', postcode: '' }

function Checkout() {
  const { checkoutOpen, closeCheckout, cart, subtotal, placeOrder } = useShop()
  const [form, setForm] = useState(EMPTY)
  const [delivery, setDelivery] = useState('standard')
  const [errors, setErrors] = useState({})
  const [order, setOrder] = useState(null)

  useEffect(() => {
    if (!checkoutOpen) return
    const onKey = (e) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  if (!checkoutOpen) return null

  const option = DELIVERY.find((d) => d.id === delivery)
  const shipping = delivery === 'standard' && subtotal >= FREE_SHIPPING ? 0 : option.price

  function close() {
    closeCheckout()
    setOrder(null)
    setErrors({})
  }

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  function submit(e) {
    e.preventDefault()
    const next = {}
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email'
    for (const f of ['firstName', 'lastName', 'address', 'city', 'postcode']) {
      if (!form[f].trim()) next[f] = 'Required'
    }
    if (!/^[+\d][\d\s-]{6,}$/.test(form.phone)) next.phone = 'Enter a valid phone number'
    setErrors(next)
    if (Object.keys(next).length) return
    setOrder(placeOrder({ ...form, delivery: option.label }, shipping))
    setForm(EMPTY)
  }

  const field = (name, label, props = {}) => (
    <label className={`co__field ${errors[name] ? 'has-error' : ''}`}>
      <span>{label}</span>
      <input value={form[name]} onChange={update(name)} {...props} />
      {errors[name] && <em>{errors[name]}</em>}
    </label>
  )

  return (
    <div className="co" role="dialog" aria-modal="true" aria-label="Checkout">
      <header className="co__top">
        <span className="co__logo">AURELLE</span>
        <button className="co__back" onClick={close}>← Back to shop</button>
      </header>

      {order ? (
        <div className="co__done">
          <div className="co__tick">✓</div>
          <h2>Thank you, {order.details.firstName}!</h2>
          <p>Your order <strong>{order.number}</strong> has been placed.</p>
          <p>We’ll send a confirmation to {order.details.email}.</p>
          <div className="co__done-sum">
            <div><span>Items</span><span>{money(order.subtotal)}</span></div>
            <div><span>Delivery</span><span>{order.shipping ? money(order.shipping) : 'Free'}</span></div>
            <div className="co__total"><span>Total paid on delivery</span><span>{money(order.total)}</span></div>
          </div>
          <button className="co__submit" onClick={close}>Continue shopping</button>
        </div>
      ) : cart.length === 0 ? (
        <div className="co__done">
          <h2>Your bag is empty</h2>
          <button className="co__submit" onClick={close}>Continue shopping</button>
        </div>
      ) : (
        <form className="co__grid" onSubmit={submit} noValidate>
          <div className="co__form">
            <section>
              <h3>Contact</h3>
              {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
              {field('phone', 'Phone', { type: 'tel', autoComplete: 'tel' })}
            </section>

            <section>
              <h3>Delivery address</h3>
              <div className="co__two">
                {field('firstName', 'First name', { autoComplete: 'given-name' })}
                {field('lastName', 'Last name', { autoComplete: 'family-name' })}
              </div>
              {field('address', 'Address', { autoComplete: 'street-address' })}
              <div className="co__two">
                {field('city', 'City', { autoComplete: 'address-level2' })}
                {field('postcode', 'Postcode', { autoComplete: 'postal-code' })}
              </div>
            </section>

            <section>
              <h3>Delivery method</h3>
              {DELIVERY.map((d) => {
                const free = d.id === 'standard' && subtotal >= FREE_SHIPPING
                return (
                  <label key={d.id} className={`co__option ${delivery === d.id ? 'is-active' : ''}`}>
                    <input
                      type="radio"
                      name="delivery"
                      checked={delivery === d.id}
                      onChange={() => setDelivery(d.id)}
                    />
                    <span className="co__opt-text">
                      <strong>{d.label}</strong>
                      <small>{d.note}</small>
                    </span>
                    <span>{free ? 'Free' : money(d.price)}</span>
                  </label>
                )
              })}
            </section>

            <section>
              <h3>Payment</h3>
              <label className="co__option is-active">
                <input type="radio" checked readOnly />
                <span className="co__opt-text">
                  <strong>Cash on delivery</strong>
                  <small>Pay when your order arrives</small>
                </span>
              </label>
              <p className="co__muted">Online card payment can be added once a payment provider is connected.</p>
            </section>
          </div>

          <aside className="co__summary">
            <h3>Order summary</h3>
            <ul>
              {cart.map((line) => {
                const p = getProduct(line.id)
                return (
                  <li key={line.key}>
                    <span className="co__thumb">
                      <img src={p.image} alt="" />
                      <b>{line.qty}</b>
                    </span>
                    <span className="co__item">
                      {p.name}
                      <small>{line.size}</small>
                    </span>
                    <span>{money(line.price * line.qty)}</span>
                  </li>
                )
              })}
            </ul>
            <div className="co__rows">
              <div><span>Subtotal</span><span>{money(subtotal)}</span></div>
              <div><span>Delivery</span><span>{shipping ? money(shipping) : 'Free'}</span></div>
              <div className="co__total"><span>Total</span><span>{money(subtotal + shipping)}</span></div>
            </div>
            <button type="submit" className="co__submit">Place order</button>
          </aside>
        </form>
      )}
    </div>
  )
}

export default Checkout
