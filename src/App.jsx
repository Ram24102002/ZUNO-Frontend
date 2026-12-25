import { lazy, Suspense, useLayoutEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import AddedSheet from './components/AddedSheet'
import Home from './pages/Home'
import Product from './pages/Product'
import About from './pages/About'
import Cart from './pages/Cart'
import Account from './pages/Account'
import AccountOrder from './pages/AccountOrder'
import NotFound from './pages/NotFound'
import ShopGender from './pages/ShopGender'
import Contact from './pages/Contact'
import Orders from './pages/Orders'
import Wishlist from './pages/Wishlist'
import Search from './pages/Search'
import ComingSoon from './pages/ComingSoon'
import DropRack from './components/DropRack'

// The design studio pulls in the canvas library, so it is only loaded when visited
const Design = lazy(() => import('./pages/Design'))
// Pages whose hero runs under the transparent navbar (keep in sync with Navbar's HERO_PAGES)
const HERO_PAGES = new Set(['/', '/shop-men', '/shop-women', '/contact'])
const loading = <p className="py-24 text-center text-ink/50">Loading…</p>

export default function App() {
  const { pathname } = useLocation()
  useLayoutEffect(() => {
    const loaderTimeout = window.setTimeout(() => {
      document.documentElement.classList.remove('app-loading')
    }, 1000)

    return () => window.clearTimeout(loaderTimeout)
  }, [])

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Navbar />
      {/* Keyed by page so the entrance animation replays on each navigation */}
      <main key={pathname} className={`page-enter flex-1 ${HERO_PAGES.has(pathname) ? 'mt-[calc(-1*var(--nav-h,0px)-1px)]' : ''}`}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/DropRack" element={<DropRack />} />
          <Route path="/product/:id" element={<Product />} />
          {/* Design studio disabled for now; swap back to <Suspense fallback={loading}><Design /></Suspense> to re-enable */}
          <Route path="/design" element={<ComingSoon />} />
          <Route path="/shop-women" element={<ShopGender key="women" gender="women" />} />
          <Route path="/shop-men" element={<ShopGender key="men" gender="men" />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/search" element={<Search />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/account" element={<Account />} />
          <Route path="/account/orders/:number" element={<AccountOrder />} />
          <Route path="*" element={<NotFound />} />        </Routes>
      </main>
      <Footer />
      <AddedSheet />
    </div>
  )
}
