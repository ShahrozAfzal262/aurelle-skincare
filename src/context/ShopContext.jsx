import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { getProduct } from '../data/products.js'

const ShopContext = createContext(null)

const STORAGE_KEY = 'aurelle-cart'

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? []
  } catch {
    return []
  }
}

export function ShopProvider({ children }) {
  // cart lines: { key, id, size, price, qty }
  const [cart, setCart] = useState(loadCart)
  const [cartOpen, setCartOpen] = useState(false)
  const [viewing, setViewing] = useState(null) // product id shown in the detail window
  const [checkoutOpen, setCheckoutOpen] = useState(false)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
  }, [cart])

  // stop the page scrolling behind the cart / product / checkout window
  useEffect(() => {
    document.body.style.overflow = cartOpen || viewing || checkoutOpen ? 'hidden' : ''
  }, [cartOpen, viewing, checkoutOpen])

  const value = useMemo(() => {
    const addToCart = (id, size, qty = 1) => {
      const product = getProduct(id)
      const chosen = size ?? product.sizes[0]
      const key = `${id}|${chosen.label}`
      setCart((lines) => {
        const found = lines.find((l) => l.key === key)
        if (found) return lines.map((l) => (l.key === key ? { ...l, qty: l.qty + qty } : l))
        return [...lines, { key, id, size: chosen.label, price: chosen.price, qty }]
      })
      setViewing(null)
      setCartOpen(true)
    }

    const setQty = (key, qty) =>
      setCart((lines) =>
        qty <= 0 ? lines.filter((l) => l.key !== key) : lines.map((l) => (l.key === key ? { ...l, qty } : l)),
      )

    const count = cart.reduce((n, l) => n + l.qty, 0)
    const subtotal = cart.reduce((n, l) => n + l.qty * l.price, 0)

    return {
      cart,
      count,
      subtotal,
      addToCart,
      setQty,
      removeLine: (key) => setQty(key, 0),
      cartOpen,
      openCart: () => setCartOpen(true),
      closeCart: () => setCartOpen(false),
      viewing,
      openProduct: (id) => setViewing(id),
      closeProduct: () => setViewing(null),
      checkoutOpen,
      openCheckout: () => {
        setCartOpen(false)
        setCheckoutOpen(true)
      },
      closeCheckout: () => setCheckoutOpen(false),
      // no payment backend yet: builds the order summary and empties the bag
      placeOrder: (details, shipping) => {
        const order = {
          number: `AU-${Date.now().toString().slice(-6)}`,
          lines: cart,
          subtotal,
          shipping,
          total: subtotal + shipping,
          details,
        }
        setCart([])
        return order
      },
    }
  }, [cart, cartOpen, viewing, checkoutOpen])

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useShop = () => useContext(ShopContext)
