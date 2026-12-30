import React, { useState, useEffect, useMemo } from 'react'
import {
  X,
  Star,
  ShoppingBag,
  Heart,
  Scissors,
  Phone,
  Check,
  Clock,
  ShieldCheck,
  Banknote,
} from 'lucide-react'
import { BUSINESS_INFO, OFFER_CONFIG } from '../data/alieData'
import useDialogA11y from '../hooks/useDialogA11y'
import { getPickupAvailability } from '../utils/storeAvailability'
import { trackDemoEvent } from '../utils/demoMetrics'

export default function QuickViewModal({
  product,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToCart,
}) {
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedPackQty, setSelectedPackQty] = useState(1)
  const [addedFeedback, setAddedFeedback] = useState(false)

  useDialogA11y(Boolean(product), onClose)

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0])
      setSelectedPackQty(1)
      setAddedFeedback(false)
    }
  }, [product])

  const pickup = useMemo(() => getPickupAvailability(), [product])

  if (!product) return null

  const activePack =
    OFFER_CONFIG.packs.find((p) => p.qty === selectedPackQty) || OFFER_CONFIG.packs[0]
  const unitPackPrice = Math.round(product.price * (1 - activePack.discountPct / 100))
  const totalPackPrice = unitPackPrice * activePack.qty
  const discountPct = Math.round(((product.mrp - product.price) / product.mrp) * 100)

  const handleAdd = () => {
    onAddToCart(
      product,
      selectedSize,
      activePack.qty,
      activePack.discountPct > 0 ? unitPackPrice : null
    )
    trackDemoEvent('add_to_bag', {
      productId: product.id,
      size: selectedSize,
      packQty: activePack.qty,
      total: totalPackPrice,
    })
    setAddedFeedback(true)
    setTimeout(() => setAddedFeedback(false), 1600)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/60 backdrop-blur-[2px] md:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="quick-view-title"
        className="animate-modal-pop relative w-full max-w-4xl bg-[#FCFBFA] shadow-[var(--shadow-modal)] grid grid-cols-1 md:grid-cols-2 max-h-[92vh] md:max-h-[90vh] rounded-t-2xl md:rounded-none overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-20 h-11 w-11 rounded-full bg-[#FCFBFA]/95 hover:bg-[#141213] hover:text-white flex items-center justify-center shadow-[var(--shadow-card)] active:scale-[0.94] transition-[background-color,color,transform] duration-150 cursor-pointer"
          aria-label="Close quick view"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Scrollable inner body on mobile bottom sheet */}
        <div className="contents md:contents">
          <div className="col-span-1 md:col-span-2 grid grid-cols-1 md:grid-cols-2 overflow-y-auto max-h-[92vh] md:max-h-[90vh]">
            {/* Image */}
            <div className="relative bg-[#F2EFEA] aspect-[4/3] sm:aspect-[4/3] md:aspect-auto md:min-h-[520px] shrink-0">
              <img
                src={product.image}
                alt={product.name}
                style={product.objectPosition ? { objectPosition: product.objectPosition } : undefined}
                className="w-full h-full object-cover object-top"
              />
              {product.badge && (
                <span className="absolute top-4 left-4 px-2.5 py-1 bg-[#141213] text-white text-[11px] font-medium">
                  {product.badge}
                </span>
              )}
            </div>

            {/* Details */}
            <div className="p-5 sm:p-7 flex flex-col gap-5">
              <div>
                <div className="flex items-center justify-between gap-3 mb-2 pr-12">
                  <span className="text-[12px] font-semibold text-[#4B1E22]">
                    {product.brand}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#524B4D] tabular-nums">
                    <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                    {product.rating.toFixed(1)} rating
                  </span>
                </div>

                <h2
                  id="quick-view-title"
                  className="font-serif text-2xl sm:text-3xl font-bold text-[#141213] leading-tight mb-1"
                >
                  {product.name}
                </h2>

                <p className="text-[13px] text-[#524B4D] mb-3">{product.fabric} · {product.color}</p>

                <div className="flex items-baseline flex-wrap gap-3 pb-4 border-b border-neutral-200 mb-4 tabular-nums">
                  <span className="text-2xl font-bold text-[#141213]">
                    ₹{product.price.toLocaleString('en-IN')}
                  </span>
                  <span className="text-sm text-[#665E60] line-through">
                    ₹{product.mrp.toLocaleString('en-IN')}
                  </span>
                  <span className="text-xs font-semibold text-emerald-700">
                    {discountPct}% off
                  </span>
                  <span className="ml-auto text-[11.5px] text-[#665E60]">Sample price</span>
                </div>

                {/* Item #2: Short scannable benefits */}
                {Array.isArray(product.benefits) && product.benefits.length > 0 && (
                  <ul className="space-y-1.5 mb-4">
                    {product.benefits.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2 text-[13.5px] leading-snug text-[#2B2627]"
                      >
                        <Check className="h-4 w-4 text-[#4B1E22] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Item #3: Live store pickup readiness + ₹0 cost */}
                <div className="flex items-start gap-2.5 px-3 py-2.5 bg-[#F5F2EE] border border-neutral-200 text-[12.5px] mb-5">
                  <Clock className="h-4 w-4 text-[#4B1E22] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#141213]">{pickup.label}</p>
                    <p className="text-[#524B4D] tabular-nums">{pickup.costLabel}</p>
                  </div>
                </div>

                {/* Size selector */}
                <div className="mb-5">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-[12px] font-medium text-[#524B4D]">Select size</p>
                    <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#4B1E22]">
                      <Scissors className="h-3.5 w-3.5" />
                      Custom fitting available
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`min-w-[48px] h-11 px-3 text-[13px] font-semibold border active:scale-[0.96] transition-[background-color,color,border-color,transform] duration-150 cursor-pointer ${
                          selectedSize === size
                            ? 'border-[#4B1E22] bg-[#4B1E22] text-white'
                            : 'border-neutral-300 text-[#141213] hover:border-[#141213]'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Item #5: Packs of 1, 2, and 3 */}
                <div className="mb-5">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-[12px] font-medium text-[#524B4D]">Pack quantity</p>
                    {OFFER_CONFIG.isDemoOffer && (
                      <span className="text-[11px] text-[#665E60]">Sample bundle offer</span>
                    )}
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {OFFER_CONFIG.packs.map((pack) => {
                      const packUnit = Math.round(product.price * (1 - pack.discountPct / 100))
                      const packTotal = packUnit * pack.qty
                      const isActive = selectedPackQty === pack.qty
                      return (
                        <button
                          key={pack.qty}
                          type="button"
                          onClick={() => {
                            setSelectedPackQty(pack.qty)
                            trackDemoEvent('pack_select', { productId: product.id, qty: pack.qty })
                          }}
                          className={`p-2.5 border text-left active:scale-[0.97] transition-[background-color,border-color,transform] duration-150 cursor-pointer ${
                            isActive
                              ? 'border-[#4B1E22] bg-[#4B1E22]/6'
                              : 'border-neutral-300 hover:border-[#141213] bg-white'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-[13px] font-semibold text-[#141213]">
                              {pack.label}
                            </span>
                            {pack.badge && (
                              <span className="text-[10px] font-semibold text-emerald-700">
                                {pack.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-[12px] text-[#524B4D] mt-0.5 tabular-nums">
                            ₹{packTotal.toLocaleString('en-IN')}
                          </p>
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>

              {/* Sticky-feeling CTA block */}
              <div className="space-y-3 pt-1">
                <div className="flex gap-2.5">
                  <button
                    type="button"
                    onClick={handleAdd}
                    className={`flex-1 h-12 text-[13.5px] font-semibold inline-flex items-center justify-center gap-2 tabular-nums active:scale-[0.98] transition-[background-color,transform] duration-150 cursor-pointer ${
                      addedFeedback
                        ? 'bg-emerald-700 text-white'
                        : 'bg-[#141213] hover:bg-[#4B1E22] text-white'
                    }`}
                  >
                    {addedFeedback ? (
                      <>
                        <Check className="h-4 w-4" />
                        Added to bag
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="h-4 w-4" />
                        Add to bag (₹{totalPackPrice.toLocaleString('en-IN')})
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product.id)}
                    className="h-12 w-12 border border-neutral-300 hover:border-[#4B1E22] inline-flex items-center justify-center active:scale-[0.95] transition-[border-color,transform] duration-150 cursor-pointer"
                    aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                  >
                    <Heart
                      className={`h-5 w-5 ${
                        isWishlisted ? 'fill-[#4B1E22] text-[#4B1E22]' : 'text-[#2B2627]'
                      }`}
                    />
                  </button>
                </div>

                <a
                  href={`https://wa.me/${BUSINESS_INFO.phoneRaw}?text=${encodeURIComponent(
                    `Hello ALIE! I'm interested in "${product.name}" (Size: ${selectedSize}, Qty: ${activePack.qty}, ₹${totalPackPrice.toLocaleString('en-IN')}). Is it available at the Jogeshwari West shop?`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full h-11 border border-[#4B1E22] text-[#4B1E22] hover:bg-[#4B1E22] hover:text-white text-[13px] font-semibold inline-flex items-center justify-center gap-2 active:scale-[0.98] transition-[background-color,color,transform] duration-150"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Ask on WhatsApp
                </a>

                {/* Item #1: Trust badges directly under Buy button */}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-neutral-200 text-[12px] text-[#2B2627]">
                  <div className="flex items-center gap-1.5">
                    <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500 shrink-0" />
                    <span>5.0 Google rated</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#4B1E22] shrink-0" />
                    <span>Stitched in-house</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Scissors className="h-3.5 w-3.5 text-[#4B1E22] shrink-0" />
                    <span>Custom fit available</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Banknote className="h-3.5 w-3.5 text-[#4B1E22] shrink-0" />
                    <span>Cash on pickup</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
