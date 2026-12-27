import React, { useState, useRef, useEffect } from 'react'
import {
  Search,
  MapPin,
  Heart,
  ShoppingBag,
  Phone,
  Star,
  Menu,
  X,
  ArrowRight,
} from 'lucide-react'
import AlieLogo from './AlieLogo'
import { BUSINESS_INFO, CATEGORIES } from '../data/alieData'

export default function Header({
  activeCategory,
  activeSection,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  searchResults,
  onSelectProduct,
  wishlistCount,
  cartCount,
  cartPulse,
  onOpenWishlist,
  onOpenCart,
  onNavigateStore,
}) {
  const [searchFocused, setSearchFocused] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const searchRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(e) {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchFocused(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const scrollToCatalog = (categoryId) => {
    onSelectCategory(categoryId)
    setMobileMenuOpen(false)
    document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header className="sticky top-0 z-40 bg-[#FCFBFA]/98 backdrop-blur-md border-b border-neutral-200">
      {/* Top Utility Bar */}
      <div className="bg-[#141213] text-white text-[12px]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <span className="inline-flex items-center gap-1.5 text-amber-300 font-medium shrink-0 tabular-nums">
              <Star className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />
              {BUSINESS_INFO.rating.toFixed(1)} ({BUSINESS_INFO.totalReviews} Google reviews)
            </span>
            <span className="hidden md:inline text-white/30">|</span>
            <span className="hidden md:inline truncate text-neutral-200">
              Open daily in Jogeshwari West, Mumbai
            </span>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <a
              href={`tel:+${BUSINESS_INFO.phoneRaw}`}
              className="inline-flex items-center gap-1.5 text-neutral-100 hover:text-white transition-colors tabular-nums"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <span className="hidden sm:inline text-white/30">|</span>
            <button
              type="button"
              onClick={onNavigateStore}
              className="hidden sm:inline-flex items-center gap-1 text-neutral-100 hover:text-white transition-colors cursor-pointer"
            >
              <MapPin className="h-3.5 w-3.5" />
              <span>Directions</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Header Row */}
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden h-11 w-11 -ml-2 flex items-center justify-center text-[#141213] hover:text-[#4B1E22] cursor-pointer"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              onSelectCategory('all')
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="shrink-0"
          >
            <AlieLogo />
          </a>
        </div>

        {/* Center Search Bar */}
        <div ref={searchRef} className="hidden md:block flex-1 max-w-xl relative">
          <div className="relative">
            <Search className="h-4 w-4 text-[#665E60] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              aria-label="Search clothing"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onChange={(e) => {
                onSearchChange(e.target.value)
                setSearchFocused(true)
              }}
              placeholder="Search Pathani suits, kurtas, Arbi thobes..."
              className="w-full h-10 pl-10 pr-9 rounded-full bg-[#F2EFEA] border border-transparent focus:border-[#4B1E22] focus:bg-white text-[13.5px] outline-none transition-[background-color,border-color,box-shadow] duration-150 placeholder:text-[#665E60]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#665E60] hover:text-[#141213] cursor-pointer"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {searchFocused && searchQuery.trim().length > 0 && (
            <div className="absolute left-0 right-0 top-12 bg-[#FCFBFA] rounded-md shadow-[var(--shadow-float)] overflow-hidden z-50">
              {searchResults.length === 0 ? (
                <div className="p-4 text-center text-sm text-[#524B4D]">
                  No styles found for "{searchQuery}". Try Pathani, kurta, or thobe.
                </div>
              ) : (
                <ul className="divide-y divide-neutral-100 max-h-80 overflow-y-auto">
                  {searchResults.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectProduct(item)
                          setSearchFocused(false)
                        }}
                        className="w-full flex items-center gap-3 p-3 hover:bg-[#F5F2EE] text-left transition-colors cursor-pointer"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-12 w-10 object-cover rounded-sm bg-[#F2EFEA]"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-[13.5px] font-semibold text-[#141213] truncate">
                            {item.name}
                          </p>
                          <p className="text-[12px] text-[#524B4D] tabular-nums">
                            {item.fabric} · ₹{item.price.toLocaleString('en-IN')}
                          </p>
                        </div>
                        <ArrowRight className="h-4 w-4 text-[#665E60]" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={onNavigateStore}
            className="hidden xl:inline-flex items-center gap-1.5 h-10 px-3 text-[13px] font-medium text-[#2B2627] hover:text-[#4B1E22] transition-colors cursor-pointer"
          >
            <MapPin className="h-4 w-4" />
            <span>Visit shop</span>
          </button>

          <button
            type="button"
            onClick={onOpenWishlist}
            className="relative h-11 w-11 flex items-center justify-center text-[#141213] hover:text-[#4B1E22] active:scale-[0.95] transition-[color,transform] duration-150 cursor-pointer"
            aria-label={`Wishlist (${wishlistCount} saved)`}
          >
            <Heart className="h-5 w-5" />
            {wishlistCount > 0 && (
              <span className="absolute top-1 right-1 h-4 min-w-[16px] px-1 rounded-full bg-[#4B1E22] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="relative inline-flex items-center gap-2 h-11 px-2.5 sm:px-3.5 text-[#141213] hover:text-[#4B1E22] active:scale-[0.96] transition-[color,transform] duration-150 cursor-pointer"
            aria-label={`Shopping bag (${cartCount} items)`}
          >
            <ShoppingBag className="h-5 w-5" />
            <span className="hidden sm:inline text-[13px] font-semibold">Bag</span>
            {cartCount > 0 && (
              <span
                className={`h-5 min-w-[20px] px-1.5 rounded-full bg-[#141213] text-white text-[11px] font-bold flex items-center justify-center tabular-nums ${
                  cartPulse ? 'animate-badge-pulse' : ''
                }`}
              >
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Search */}
      <div className="md:hidden px-4 pb-3">
        <div className="relative">
          <Search className="h-4 w-4 text-[#665E60] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            aria-label="Search clothing"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search Pathani suits, kurtas, thobes..."
            className="w-full h-10 pl-10 pr-4 rounded-full bg-[#F2EFEA] text-[14px] outline-none focus:bg-white focus:border focus:border-[#4B1E22]"
          />
        </div>
      </div>

      {/* Desktop Category Navigation (sentence case) */}
      <nav aria-label="Primary categories" className="hidden lg:block border-t border-neutral-100 bg-[#FCFBFA]">
        <div className="max-w-[1380px] mx-auto px-6 h-11 flex items-center justify-between">
          <ul className="flex items-center gap-6 xl:gap-7">
            {CATEGORIES.map((cat) => {
              const isActive = activeSection === 'catalog' && activeCategory === cat.id
              return (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => scrollToCatalog(cat.id)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`h-11 inline-flex items-center text-[13px] font-medium border-b-2 transition-colors cursor-pointer ${
                      isActive || (!activeSection && activeCategory === cat.id)
                        ? 'border-[#4B1E22] text-[#4B1E22] font-semibold'
                        : 'border-transparent text-[#2B2627] hover:text-[#4B1E22]'
                    }`}
                  >
                    {cat.label}
                  </button>
                </li>
              )
            })}
            <li>
              <a
                href="#reviews-section"
                aria-current={activeSection === 'reviews' ? 'location' : undefined}
                className={`h-11 inline-flex items-center text-[13px] font-medium border-b-2 transition-colors ${
                  activeSection === 'reviews'
                    ? 'border-[#4B1E22] text-[#4B1E22] font-semibold'
                    : 'border-transparent text-[#2B2627] hover:text-[#4B1E22]'
                }`}
              >
                Reviews
              </a>
            </li>
            <li>
              <button
                type="button"
                onClick={onNavigateStore}
                aria-current={activeSection === 'store' ? 'location' : undefined}
                className={`h-11 inline-flex items-center text-[13px] font-medium border-b-2 transition-colors cursor-pointer ${
                  activeSection === 'store'
                    ? 'border-[#4B1E22] text-[#4B1E22] font-semibold'
                    : 'border-transparent text-[#2B2627] hover:text-[#4B1E22]'
                }`}
              >
                Store and hours
              </button>
            </li>
          </ul>

          <a
            href={`https://wa.me/${BUSINESS_INFO.phoneRaw}?text=${encodeURIComponent(
              'Hello ALIE! I would like to ask about your latest Pathani suits and custom tailoring.'
            )}`}
            target="_blank"
            rel="noreferrer"
            className="text-[13px] font-semibold text-[#4B1E22] hover:underline underline-offset-4"
          >
            Message on WhatsApp
          </a>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-neutral-200 bg-[#FCFBFA] px-4 py-3 shadow-[var(--shadow-float)]">
          <ul className="flex flex-col divide-y divide-neutral-100">
            {CATEGORIES.map((cat) => (
              <li key={cat.id}>
                <button
                  type="button"
                  onClick={() => scrollToCatalog(cat.id)}
                  className={`w-full py-3.5 text-left text-[14px] font-medium ${
                    activeCategory === cat.id ? 'text-[#4B1E22] font-semibold' : 'text-[#141213]'
                  }`}
                >
                  {cat.label}
                </button>
              </li>
            ))}
            <li>
              <a
                href="#reviews-section"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full py-3.5 text-left text-[14px] font-medium text-[#141213]"
              >
                Reviews
              </a>
            </li>
            <li>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false)
                  onNavigateStore()
                }}
                className="w-full py-3.5 text-left text-[14px] font-medium text-[#141213]"
              >
                Store and hours
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
