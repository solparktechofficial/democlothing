import React, { useState, useMemo, useEffect, useRef } from 'react'
import {
  Scissors,
  ShieldCheck,
  Sparkles,
  Star,
  ArrowRight,
  MessageCircle,
  Banknote,
  Instagram,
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
import useRevealOnScroll from './hooks/useRevealOnScroll'
import {
  BUSINESS_INFO,
  CATEGORIES,
  SHOP_BY_CATEGORY_CARDS,
  PRODUCTS,
} from './data/alieData'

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

  const [catRef, catVisible] = useRevealOnScroll()
  const [catalogRef, catalogVisible] = useRevealOnScroll()
  const [bespokeRef, bespokeVisible] = useRevealOnScroll()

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

  // Lightweight scroll-spy for Krug Trunk Test orientation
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
      showToast(exists ? 'Removed from Wishlist' : 'Saved to Wishlist')
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId]
    })
  }

  const addToCart = (product, size) => {
    const chosenSize = size || product.sizes[0]
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.id === product.id && item.size === chosenSize
      )
      if (idx > -1) {
        const next = [...prev]
        next[idx] = { ...next[idx], qty: next[idx].qty + 1 }
        return next
      }
      return [...prev, { ...product, size: chosenSize, qty: 1 }]
    })
    setCartPulse(true)
    setTimeout(() => setCartPulse(false), 420)
    showToast(`Added ${product.name} (${chosenSize}) to Bag`)
  }

  const updateCartQty = (id, size, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id && item.size === size
            ? { ...item, qty: item.qty + delta }
            : item
        )
        .filter((item) => item.qty > 0)
    )
  }

  const removeFromCart = (id, size) => {
    const snapshot = cart
    const removedItem = cart.find((i) => i.id === id && i.size === size)
    setCart((prev) => prev.filter((item) => !(item.id === id && item.size === size)))
    if (removedItem) {
      showToast(`Removed ${removedItem.name}`, () => setCart(snapshot))
    }
  }

  const clearCart = () => {
    const snapshot = cart
    setCart([])
    showToast('Bag cleared', () => setCart(snapshot))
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
    CATEGORIES.find((c) => c.id === activeCategory)?.label || 'ALL COLLECTIONS'

  return (
    <div className="min-h-screen flex flex-col bg-[#FCFBFA] text-[#141213]">
      <Header
        activeCategory={activeCategory}
        activeSection={activeSection}
        onSelectCategory={setActiveCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchResults={searchResults}
        onSelectProduct={setQuickViewProduct}
        wishlistCount={wishlist.length}
        cartCount={totalBagCount}
        cartPulse={cartPulse}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenCart={() => setCartOpen(true)}
        onNavigateStore={navigateToStore}
      />

      <main className="flex-1">
        {/* Full-bleed Editorial Hero Carousel */}
        <HeroCarousel
          onSelectCategory={setActiveCategory}
          onNavigateStore={navigateToStore}
        />

        {/* Trust & Real VOC Proof Strip */}
        <section className="border-b border-neutral-200 bg-[#F5F2EE]">
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-5 grid grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-[#4B1E22] shrink-0" />
              <div>
                <p className="text-[12.5px] font-bold text-[#141213]">Direct Manufacturer</p>
                <p className="text-[11.5px] text-[#524B4D]">In-house quality fabrics</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Scissors className="h-5 w-5 text-[#4B1E22] shrink-0" />
              <div>
                <p className="text-[12.5px] font-bold text-[#141213]">Custom-Made Fits</p>
                <p className="text-[11.5px] text-[#524B4D]">Tailored sizing in-store</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Star className="h-5 w-5 text-[#4B1E22] shrink-0" />
              <div>
                <p className="text-[12.5px] font-bold text-[#141213] tabular-nums">
                  5.0★ Google Rated
                </p>
                <p className="text-[11.5px] text-[#524B4D]">“Best pathani store in India”</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Banknote className="h-5 w-5 text-[#4B1E22] shrink-0" />
              <div>
                <p className="text-[12.5px] font-bold text-[#141213]">Cash Only In-Store</p>
                <p className="text-[11.5px] text-[#524B4D]">Jogeshwari West flagship</p>
              </div>
            </div>
          </div>
        </section>

        {/* Live Store Update Strip */}
        <div className="bg-[#4B1E22] text-white">
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-center gap-3 text-center text-[12.5px] tracking-wide">
            <Sparkles className="h-3.5 w-3.5 text-[#F0CFD3]" />
            <span>Open Daily · New Pathani &amp; festive stock arriving regularly in Jogeshwari West</span>
            <a
              href={BUSINESS_INFO.instagram.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 underline underline-offset-4 text-[#F0CFD3] hover:text-white font-semibold"
            >
              <Instagram className="h-3.5 w-3.5" />
              {BUSINESS_INFO.instagram.handle}
            </a>
          </div>
        </div>

        {/* Shop By Category Section */}
        <section
          ref={catRef}
          className={`reveal-section ${catVisible ? 'is-visible' : ''} max-w-[1380px] mx-auto px-4 sm:px-6 pt-16 pb-10`}
        >
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[12px] font-bold tracking-[0.18em] uppercase text-[#4B1E22] mb-1.5">
                Curated Departments
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#141213]">
                Shop By Category
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all')
                document
                  .getElementById('catalog-section')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="hidden sm:inline-flex items-center gap-1.5 text-[12px] font-semibold tracking-[0.12em] uppercase text-[#141213] hover:text-[#4B1E22] cursor-pointer"
            >
              View All <ArrowRight className="h-4 w-4" />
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
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/22 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#F0CFD3] mb-1">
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

        {/* Product Catalog Section */}
        <section
          id="catalog-section"
          ref={catalogRef}
          className={`reveal-section ${catalogVisible ? 'is-visible' : ''} max-w-[1380px] mx-auto px-4 sm:px-6 py-12 sm:py-16`}
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-neutral-200 mb-6">
            <div>
              <p className="text-[12px] font-bold tracking-[0.18em] uppercase text-[#4B1E22] mb-1.5">
                {BUSINESS_INFO.brandLabel}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#141213]">
                {activeCategoryLabel}
              </h2>
              <p className="text-[13px] text-[#524B4D] mt-1 tabular-nums">
                Showing {filteredProducts.length} styles · Sample pricing for client preview
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Mobile/tablet category pills */}
              <div className="flex lg:hidden gap-2 overflow-x-auto no-scrollbar pb-1 max-w-full">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`shrink-0 h-9 px-3.5 text-[11.5px] font-semibold tracking-wider uppercase border cursor-pointer ${
                      activeCategory === cat.id
                        ? 'bg-[#4B1E22] border-[#4B1E22] text-white'
                        : 'border-neutral-300 text-[#2B2627]'
                    }`}
                  >
                    {cat.label.replace('ALL COLLECTIONS', 'ALL')}
                  </button>
                ))}
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort products"
                className="h-10 px-3 border border-neutral-300 bg-white text-[12.5px] font-medium text-[#141213] outline-none focus:border-[#4B1E22] cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Active Filter / Search Chips */}
          {(activeCategory !== 'all' || searchQuery.trim() !== '') && (
            <div className="flex flex-wrap items-center gap-2 mb-6">
              {activeCategory !== 'all' && (
                <button
                  type="button"
                  onClick={() => setActiveCategory('all')}
                  className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full bg-[#4B1E22]/10 text-[#4B1E22] text-[12px] font-semibold hover:bg-[#4B1E22]/20 cursor-pointer"
                >
                  <span>Category: {activeCategoryLabel}</span>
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
                Clear all
              </button>
            </div>
          )}

          {filteredProducts.length === 0 ? (
            <div className="py-20 text-center bg-[#F5F2EE] border border-neutral-200">
              <p className="font-serif text-2xl font-bold text-[#141213] mb-2">
                No matching items found
              </p>
              <p className="text-[14px] text-[#524B4D] mb-5">
                Try clearing your search or switching back to all collections.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('all')
                  setSearchQuery('')
                }}
                className="h-11 px-6 bg-[#141213] text-white text-[12px] font-semibold tracking-[0.14em] uppercase hover:bg-[#4B1E22] transition-colors cursor-pointer"
              >
                Reset Filters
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
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          )}
        </section>

        {/* Full-Width Bespoke Custom Tailoring Editorial Banner */}
        <section
          ref={bespokeRef}
          className={`reveal-section ${bespokeVisible ? 'is-visible' : ''} relative bg-[#1B1112] text-white overflow-hidden`}
        >
          <img
            src="/images/hero-bespoke.webp"
            alt="ALIE Custom Tailoring Studio"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1B1112] via-[#1B1112]/80 to-transparent" />
          <div className="relative max-w-[1380px] mx-auto px-4 sm:px-6 py-20 sm:py-24">
            <div className="max-w-xl">
              <p className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.18em] uppercase text-[#F0CFD3] mb-3">
                <Scissors className="h-3.5 w-3.5" />
                Made to Measure in Mumbai
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-bold leading-tight mb-4">
                Personalized Designs.
                <br />
                Tailored Exclusively to You.
              </h2>
              <p className="text-[15.5px] leading-relaxed text-neutral-200 max-w-prose mb-8">
                Whether you need a sharp wedding Pathani, a custom-length Arbi Thobe, or a
                signature collar design — visit our Amrut Nagar studio for custom sizes and
                precision tailoring.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/${BUSINESS_INFO.phoneRaw}?text=${encodeURIComponent(
                    'Hello ALIE! I want to book a custom tailoring consultation at your Jogeshwari West shop.'
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="h-12 px-7 bg-[#FCFBFA] text-[#141213] hover:bg-[#4B1E22] hover:text-white text-[12px] font-semibold tracking-[0.14em] uppercase inline-flex items-center gap-2 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  Book Fitting on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={navigateToStore}
                  className="h-12 px-6 border border-white/55 text-white hover:bg-white/10 text-[12px] font-semibold tracking-[0.14em] uppercase transition-colors cursor-pointer"
                >
                  Store Timings
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Verified Google Reviews */}
        <ReviewsSection />

        {/* Complete Store Info / Hours / Popular Times / Maps */}
        <StoreSection />

        {/* Compact Store Policies & FAQ */}
        <StoreFaqSection />
      </main>

      <Footer onSelectCategory={setActiveCategory} />

      {/* Sticky Mobile Action Bar */}
      <MobileActionBar
        cartCount={totalBagCount}
        onOpenCart={() => setCartOpen(true)}
      />

      {/* Accessible Drawers & Modals */}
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
        onClose={() => setCartOpen(false)}
        onUpdateQty={updateCartQty}
        onRemove={removeFromCart}
        onClear={clearCart}
      />

      <WishlistDrawer
        isOpen={wishlistOpen}
        products={wishlistProducts}
        onClose={() => setWishlistOpen(false)}
        onRemove={toggleWishlist}
        onMoveToCart={(product) => {
          addToCart(product, product.sizes[0])
          toggleWishlist(product.id)
          setWishlistOpen(false)
          setCartOpen(true)
        }}
      />

      {/* Toast Notification with Undo Support */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="animate-toast-pop fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-[60] px-5 py-3 bg-[#141213] text-white text-[13px] font-medium shadow-[0_12px_32px_rgba(20,18,19,0.28)] border border-white/15 inline-flex items-center gap-3 whitespace-nowrap"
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
