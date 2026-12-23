import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Intro from './components/Intro.jsx'
import Consult from './components/Consult.jsx'
import Footer from './components/Footer.jsx'
import ProductModal from './components/ProductModal.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import Checkout from './components/Checkout.jsx'
import { ShopProvider } from './context/ShopContext.jsx'

function App() {
  return (
    <ShopProvider>
      <div className="page">
        <div className="shell">
          <Navbar />
          <main>
            <Hero />
            <Intro />
            <Consult />
          </main>
          <Footer />
        </div>
      </div>
      <ProductModal />
      <CartDrawer />
      <Checkout />
    </ShopProvider>
  )
}

export default App
