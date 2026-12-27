import React, { useState, useEffect } from 'react'
import { X, Star, ShoppingBag, Heart, Scissors, Phone, Check } from 'lucide-react'
import { BUSINESS_INFO } from '../data/alieData'
import useDialogA11y from '../hooks/useDialogA11y'

export default function QuickViewModal({
  product,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToCart,
}) {
  const [selectedSize, setSelectedSize] = useState('')
  const [addedFeedback, setAddedFeedback] = useState(false)

  useDialogA11y(Boolean(product), onClose)

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0])
      setAddedFeedback(false)
    }
  }, [product])

  if (!product) return null

  const discountPct = Math.round(((product.mrp - product.price) / product.mrp) * 100)

  const handleAdd = () => {
    onAddToCart(product, selectedSize)
    setAddedFeedback(true)
    setTimeout(() => setAddedFeedback(false), 1600)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-[2px] p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="quick-view-title"
        className="animate-modal-pop relative w-full max-w-4xl bg-[#FCFBFA] shadow-[var(--shadow-modal)] grid grid-cols-1 md:grid-cols-2 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-10 h-11 w-11 rounded-full bg-[#FCFBFA]/95 hover:bg-[#141213] hover:text-white flex items-center justify-center shadow-[var(--shadow-card)] active:scale-[0.94] transition-[background-color,color,transform] duration-150 cursor-pointer"
          aria-label="Close quick view"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Image */}
        <div className="relative bg-[#F2EFEA] aspect-[3/4] md:aspect-auto md:min-h-[480px]">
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
        <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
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
              className="font-serif text-3xl font-bold text-[#141213] leading-tight mb-2"
            >
              {product.name}
            </h2>

            <p className="text-[13.5px] text-[#524B4D] mb-4">{product.fabric}</p>

            <div className="flex items-baseline flex-wrap gap-3 pb-4 border-b border-neutral-200 mb-5 tabular-nums">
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

            <p className="text-[15px] leading-relaxed text-[#2B2627] max-w-prose mb-6">
              {product.description}
            </p>

            <div className="mb-5">
              <p className="text-[12px] font-medium text-[#524B4D] mb-2">
                Shade: <span className="text-[#141213] font-semibold">{product.color}</span>
              </p>
              <span
                className="inline-block h-6 w-6 rounded-full border-2 border-[#4B1E22] ring-2 ring-white shadow-sm"
                style={{ backgroundColor: product.colorHex }}
              />
            </div>

            <div className="mb-6">
              <div className="flex items-center justify-between mb-2.5">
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
                    className={`min-w-[50px] h-11 px-3.5 text-[13px] font-semibold border active:scale-[0.96] transition-[background-color,color,border-color,transform] duration-150 cursor-pointer ${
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
          </div>

          <div className="space-y-3">
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={handleAdd}
                className={`flex-1 h-12 text-[13.5px] font-semibold inline-flex items-center justify-center gap-2 active:scale-[0.98] transition-[background-color,transform] duration-150 cursor-pointer ${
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
                    Add to bag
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
                `Hello ALIE! I'm interested in "${product.name}" (Size: ${selectedSize}, ₹${product.price}). Is it available at the Jogeshwari West shop?`
              )}`}
              target="_blank"
              rel="noreferrer"
              className="w-full h-11 border border-[#4B1E22] text-[#4B1E22] hover:bg-[#4B1E22] hover:text-white text-[13px] font-semibold inline-flex items-center justify-center gap-2 active:scale-[0.98] transition-[background-color,color,transform] duration-150"
            >
              <Phone className="h-3.5 w-3.5" />
              Ask on WhatsApp
            </a>

            <p className="text-[12px] text-[#524B4D] text-center">
              Store pickup only. <strong>Cash payments only</strong> at Jogeshwari West.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
