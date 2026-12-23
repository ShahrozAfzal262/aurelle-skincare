import { getProduct } from '../data/products.js'
import { useShop } from '../context/ShopContext.jsx'
import { money } from '../utils/money.js'
import './Hero.css'

const avatars = ['/images/avatar-1.jpg', '/images/avatar-3.jpg', '/images/avatar-4.jpg']
const featured = getProduct('golden-barrier-serum')

function Hero() {
  const { cart, addToCart, openProduct, openCart } = useShop()
  const added = cart.some((l) => l.id === featured.id)

  const quickAdd = () => (added ? openCart() : addToCart(featured.id))

  return (
    <section className="hero">
      <img className="hero__bg" src="/images/sole.png" alt="Smiling woman holding a moisture repair cream" />
      <div className="hero__fade" />

      <h1 className="hero__title">
        Let Your Skin
        <br />
        Breathe and Bloom
        <br />
        Every Day
      </h1>

      <div className="product-card">
        <button className="product-card__open" onClick={() => openProduct(featured.id)} aria-label={`View ${featured.name} details`}>
          <p className="product-card__name">{featured.name}</p>
          <p className="product-card__price">{money(featured.price)}</p>
          <img src={featured.image} alt={`${featured.name} bottle`} />
          <span className="product-card__view">View details</span>
        </button>
        <button
          className={`product-card__add ${added ? 'is-added' : ''}`}
          aria-label={added ? 'Added, open bag' : 'Add to cart'}
          onClick={quickAdd}
        >
          {added ? '✓' : '+'}
        </button>
      </div>

      <div className="community">
        {avatars.map((src, i) => (
          <img key={src} src={src} alt="" className={`community__avatar community__avatar--${i + 1}`} />
        ))}
        <span className="community__count">18k</span>
      </div>

      <div className="hero__bottom">
        <p>
          Small-batch botanical formulas that calm, restore and hydrate, so your
          skin can find its own healthy glow again, one gentle step at a time
        </p>
        <div className="hero__cta">
          <button className="btn btn--dark" onClick={() => openProduct(featured.id)}>Shop the Ritual</button>
          <a href="#" className="btn btn--light">Learn more</a>
        </div>
      </div>
    </section>
  )
}

export default Hero
