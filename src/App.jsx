import React, { useState, useMemo, useEffect, useRef } from 'react'
import {
  Scissors,
  ShieldCheck,
  Star,
  MessageCircle,
  Banknote,
  X,
  RotateCcw,
} from 'lucide-react'
import Header from './components/Header'
import HeroCarousel from './components/HeroCarousel'
import ProductCard from './components/ProductCard'
import QuickViewModal from './components/QuickViewModal'
import CartDrawer from './components/CartDrawer'
import WishlistDrawer from './components/WishlistDrawer'
import ReviewsSection from './components/ReviewsSection'
import StoreSection from './components/StoreSection'
import StoreFaqSection from './components/StoreFaqSection'
import MobileActionBar from './components/MobileActionBar'
import Footer from './components/Footer'
import {
  CATEGORIES,
  SHOP_BY_CATEGORY_CARDS,
  PRODUCTS,
  BUSINESS_INFO,
} from './data/alieData'
import { trackDemoEvent } from './utils/demoMetrics'

export default function App() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [activeSection, setActiveSection] = useState('')
  const [sortBy, setSortBy] = useState('featured')
  const [searchQuery, setSearchQuery] = useState('')
  const [quickViewProduct, setQuickViewProduct] = useState(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [wishlistOpen, setWishlistOpen] = useState(false)
  const [cartPulse, setCartPulse] = useState(false)
  const [toast, setToast] = useState(null)
  const toastTimerRef = useRef(null)

  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('alie_wishlist') || '[]')
    } catch {
      return []
    }
  })

  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('alie_cart') || '[]')
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('alie_wishlist', JSON.stringify(wishlist))
    } catch {}
  }, [wishlist])

  useEffect(() => {
    try {
      localStorage.setItem('alie_cart', JSON.stringify(cart))
    } catch {}
  }, [cart])

  useEffect(() => {
    const sections = [
      { id: 'catalog-section', key: 'catalog' },
      { id: 'reviews-section', key: 'reviews' },
      { id: 'store-section', key: 'store' },
    ]
    const handleScroll = () => {
      const y = window.scrollY + 180
      let current = ''
      for (const s of sections) {
        const el = document.getElementById(s.id)
        if (el && y >= el.offsetTop) current = s.key
      }
      setActiveSection(current)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const showToast = (message, undoAction = null) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    setToast({ message, undoAction })
    toastTimerRef.current = setTimeout(() => setToast(null), undoAction ? 4500 : 2400)
  }

  const toggleWishlist = (productId) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId)
      showToast(exists ? 'Removed from wishlist' : 'Saved to wishlist')
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId]
    })
  }

  const addToCart = (product, size, qty = 1, unitPriceOverride = null) => {
    const chosenSize = size || product.sizes[0]
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) =>
          item.id === product.id &&
          item.size === chosenSize &&
          (item.unitPriceOverride ?? null) === (unitPriceOverride ?? null)
      )
      if (idx > -1) {
        const next = [...prev]
        next[idx] = { ...next[idx], qty: next[idx].qty + qty }
        return next
      }
      return [...prev, { ...product, size: chosenSize, qty, unitPriceOverride }]
    })
    setCartPulse(true)
    setTimeout(() => setCartPulse(false), 380)
    showToast(
      qty > 1
        ? `Added ${qty}× ${product.name} (${chosenSize})`
        : `Added ${product.name} (${chosenSize})`
    )
  }

  const updateCartQty = (id, size, delta, unitPriceOverride = null) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id &&
          item.size === size &&
          (item.unitPriceOverride ?? null) === (unitPriceOverride ?? null)
            ? { ...item, qty: item.qty + delta }
            : item
        )
        .filter((item) => item.qty > 0)
    )
  }

  const removeFromCart = (id, size, unitPriceOverride = null) => {
    const snapshot = cart
    const removedItem = cart.find(
      (i) =>
        i.id === id &&
        i.size === size &&
        (i.unitPriceOverride ?? null) === (unitPriceOverride ?? null)
    )
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(
            item.id === id &&
            item.size === size &&
            (item.unitPriceOverride ?? null) === (unitPriceOverride ?? null)
          )
      )
    )
    if (removedItem) {
      showToast(`Removed ${removedItem.name}`, () => setCart(snapshot))
    }
  }

  const openQuickView = (product) => {
    setQuickViewProduct(product)
    trackDemoEvent('product_view', { productId: product.id })
  }

  const clearCart = () => {
    const snapshot = cart
    setCart([])
    showToast('Bag cleared', () => setCart(snapshot))
  }

  const browseCatalog = () => {
    setCartOpen(false)
    setWishlistOpen(false)
    document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' })
  }

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return []
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.color.toLowerCase().includes(q)
    )
  }, [searchQuery])

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS]
    if (activeCategory !== 'all') {
      list = list.filter((p) => p.category === activeCategory)
    }
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase()
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.fabric.toLowerCase().includes(q) ||
          p.color.toLowerCase().includes(q)
      )
    }
    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price)
    if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price)
    return list
  }, [activeCategory, searchQuery, sortBy])

  const wishlistProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlist.includes(p.id)),
    [wishlist]
  )

  const navigateToStore = () => {
    document.getElementById('store-section')?.scrollIntoView({ behavior: 'smooth' })
  }

  const totalBagCount = cart.reduce((a, b) => a + b.qty, 0)
  const activeCategoryLabel =
    CATEGORIES.find((c) => c.id === activeCategory)?.label || 'All'

  return (
    <div className="min-h-screen flex flex-col bg-[#FCFBFA] text-[#141213]">
      <Header
        activeCategory={activeCategory}
        activeSection={activeSection}
        onSelectCategory={setActiveCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchResults={searchResults}
        onSelectProduct={openQuickView}
        wishlistCount={wishlist.length}
        cartCount={totalBagCount}
        cartPulse={cartPulse}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenCart={() => setCartOpen(true)}
        onNavigateStore={navigateToStore}
      />

      <main className="flex-1">
        <HeroCarousel
          onSelectCategory={setActiveCategory}
          onNavigateStore={navigateToStore}
        />

        {/* Single focused trust bar (redundant 3rd maroon strip removed) */}
        <section className="border-b border-neutral-200 bg-[#F5F2EE]">
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-5 grid grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-[#4B1E22] shrink-0" />
              <div>
                <p className="text-[13px] font-semibold text-[#141213]">Direct manufacturer</p>
                <p className="text-[12px] text-[#524B4D]">Stitched in-house</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Scissors className="h-5 w-5 text-[#4B1E22] shrink-0" />
              <div>
                <p className="text-[13px] font-semibold text-[#141213]">Custom sizes</p>
                <p className="text-[12px] text-[#524B4D]">Measured at the shop</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Star className="h-5 w-5 text-[#4B1E22] shrink-0" />
              <div>
                <p className="text-[13px] font-semibold text-[#141213] tabular-nums">
                  5.0 on Google
                </p>
                <p className="text-[12px] text-[#524B4D]">“Best pathani store in India”</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Banknote className="h-5 w-5 text-[#4B1E22] shrink-0" />
              <div>
                <p className="text-[13px] font-semibold text-[#141213]">Cash only in-store</p>
                <p className="text-[12px] text-[#524B4D]">Jogeshwari West shop</p>
              </div>
            </div>
          </div>
        </section>

        {/* Shop by category */}
        <section className="max-w-[1380px] mx-auto px-4 sm:px-6 pt-16 pb-10">
          <div className="flex items-end justify-between gap-4 mb-8">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#141213]">
              Shop by category
            </h2>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all')
                document
                  .getElementById('catalog-section')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="hidden sm:inline-flex items-center text-[13px] font-semibold text-[#4B1E22] hover:underline underline-offset-4 cursor-pointer"
            >
              View all
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {SHOP_BY_CATEGORY_CARDS.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => {
                  setActiveCategory(card.id)
                  document
                    .getElementById('catalog-section')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="group relative aspect-[3/4] overflow-hidden bg-[#F2EFEA] text-left cursor-pointer"
              >
                <img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <p className="text-[11.5px] font-medium text-[#F0CFD3] mb-0.5 tabular-nums">
                    {card.count}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-[26px] font-bold leading-tight">
                    {card.title}
                  </h3>
                  <p className="text-[12.5px] text-neutral-200 mt-0.5">{card.subtitle}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Product catalog */}
        <section
          id="catalog-section"
          className="max-w-[1380px] mx-auto px-4 sm:px-6 py-12 sm:py-16"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-neutral-200 mb-6">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#141213]">
                {activeCategory === 'all' ? 'All collections' : activeCategoryLabel}
              </h2>
              <p className="text-[13px] text-[#524B4D] mt-1 tabular-nums">
                {filteredProducts.length} styles · Sample prices for demo
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex lg:hidden gap-2 overflow-x-auto no-scrollbar pb-1 max-w-full">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`shrink-0 h-9 px-3.5 text-[12px] font-medium border cursor-pointer ${
                      activeCategory === cat.id
                        ? 'bg-[#4B1E22] border-[#4B1E22] text-white'
                        : 'border-neutral-300 text-[#2B2627]'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              <label className="sr-only" htmlFor="catalog-sort">
                Sort products
              </label>
              <select
                id="catalog-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="h-10 px-3 border border-neutral-300 bg-white text-[13px] font-medium text-[#141213] outline-none focus:border-[#4B1E22] cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to high</option>
                <option value="price-desc">Price: High to low</option>
              </select>
            </div>
          </div>

          {(activeCategory !== 'all' || searchQuery.trim() !== '') && (
            <div className="flex flex-wrap items-center gap-2 mb-6">
              {activeCategory !== 'all' && (
                <button
                  type="button"
                  onClick={() => setActiveCategory('all')}
                  className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full bg-[#4B1E22]/10 text-[#4B1E22] text-[12px] font-semibold hover:bg-[#4B1E22]/20 cursor-pointer"
                >
                  <span>{activeCategoryLabel}</span>
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
              {searchQuery.trim() !== '' && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full bg-[#F2EFEA] text-[#141213] text-[12px] font-semibold hover:bg-neutral-200 cursor-pointer"
                >
                  <span>Search: “{searchQuery}”</span>
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('all')
                  setSearchQuery('')
                }}
                className="text-[12px] font-semibold text-[#524B4D] hover:text-[#4B1E22] underline underline-offset-4 ml-1 cursor-pointer"
              >
                Clear filters
              </button>
            </div>
          )}

          {filteredProducts.length === 0 ? (
            <div className="py-20 text-center bg-[#F5F2EE] border border-neutral-200">
              <p className="font-serif text-2xl font-bold text-[#141213] mb-2">
                No styles match your filter
              </p>
              <p className="text-[14px] text-[#524B4D] mb-5">
                {searchQuery.trim()
                  ? `No results found for “${searchQuery}”.`
                  : 'Try viewing all collections.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('all')
                  setSearchQuery('')
                }}
                className="h-11 px-6 bg-[#141213] text-white text-[13px] font-semibold hover:bg-[#4B1E22] active:scale-[0.97] transition-[background-color,transform] duration-150 cursor-pointer"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-10">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlist.includes(product.id)}
                  onToggleWishlist={toggleWishlist}
                  onAddToCart={addToCart}
                  onQuickView={openQuickView}
                />
              ))}
            </div>
          )}
        </section>

        {/* Custom tailoring banner */}
        <section className="relative bg-[#1B1112] text-white overflow-hidden">
          <img
            src="./images/hero-bespoke.webp"
            alt="Fabric cutting table at ALIE"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1B1112] via-[#1B1112]/80 to-transparent" />
          <div className="relative max-w-[1380px] mx-auto px-4 sm:px-6 py-20 sm:py-24">
            <div className="max-w-xl">
              <h2 className="font-serif text-4xl sm:text-5xl font-bold leading-tight mb-4">
                Cut to your measurements.
              </h2>
              <p className="text-[15.5px] leading-relaxed text-neutral-200 max-w-prose mb-8">
                Need a wedding Pathani, a custom-length Arbi thobe, or a specific collar? Come to our Amrut Nagar shop for exact measurements and fittings.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/${BUSINESS_INFO.phoneRaw}?text=${encodeURIComponent(
                    'Hello ALIE! I want to book a custom tailoring fitting at your Jogeshwari West shop.'
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="h-12 px-7 bg-[#FCFBFA] text-[#141213] hover:bg-[#4B1E22] hover:text-white text-[13.5px] font-semibold inline-flex items-center gap-2 active:scale-[0.97] transition-[background-color,color,transform] duration-150"
                >
                  <MessageCircle className="h-4 w-4" />
                  Book fitting on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={navigateToStore}
                  className="h-12 px-6 border border-white/55 text-white hover:bg-white/10 text-[13.5px] font-medium active:scale-[0.97] transition-[background-color,transform] duration-150 cursor-pointer"
                >
                  Store timings
                </button>
              </div>
            </div>
          </div>
        </section>

        <ReviewsSection />
        <StoreSection />
        <StoreFaqSection />
      </main>

      <Footer onSelectCategory={setActiveCategory} />

      <MobileActionBar
        cartCount={totalBagCount}
        onOpenCart={() => setCartOpen(true)}
      />

      <QuickViewModal
        product={quickViewProduct}
        isWishlisted={quickViewProduct ? wishlist.includes(quickViewProduct.id) : false}
        onClose={() => setQuickViewProduct(null)}
        onToggleWishlist={toggleWishlist}
        onAddToCart={addToCart}
      />

      <CartDrawer
        isOpen={cartOpen}
        items={cart}
        allProducts={PRODUCTS}
        onClose={() => setCartOpen(false)}
        onAddToCart={addToCart}
        onUpdateQty={updateCartQty}
        onRemove={removeFromCart}
        onClear={clearCart}
        onBrowseCatalog={browseCatalog}
      />

      <WishlistDrawer
        isOpen={wishlistOpen}
        products={wishlistProducts}
        onClose={() => setWishlistOpen(false)}
        onRemove={toggleWishlist}
        onBrowseCatalog={browseCatalog}
        onMoveToCart={(product) => {
          addToCart(product, product.sizes[0])
          toggleWishlist(product.id)
          setWishlistOpen(false)
          setCartOpen(true)
        }}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="animate-toast-pop fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-[60] px-5 py-3 bg-[#141213] text-white text-[13px] font-medium shadow-[var(--shadow-float)] border border-white/15 inline-flex items-center gap-3 whitespace-nowrap"
        >
          <span>{toast.message}</span>
          {toast.undoAction && (
            <button
              type="button"
              onClick={() => {
                toast.undoAction()
                setToast(null)
              }}
              className="inline-flex items-center gap-1 text-[#F0CFD3] hover:text-white font-semibold underline underline-offset-2 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Undo
            </button>
          )}
        </div>
      )}
    </div>
  )
}
