import React, { useState } from 'react'
import { Heart, ShoppingBag, Eye, Star, Check } from 'lucide-react'

export default function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
}) {
  const [justAdded, setJustAdded] = useState(false)
  const discountPct = Math.round(((product.mrp - product.price) / product.mrp) * 100)

  const handleQuickAdd = () => {
    onAddToCart(product, product.sizes[0])
    setJustAdded(true)
    setTimeout(() => setJustAdded(false), 1400)
  }

  return (
    <article className="group flex flex-col bg-[#FCFBFA]">
      {/* Image Frame (3:4 vertical catalog proportion) */}
      <div className="relative aspect-[3/4] bg-[#F2EFEA] overflow-hidden mb-3">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          decoding="async"
          onClick={() => onQuickView(product)}
          style={{
            ...(product.imageFilter ? { filter: product.imageFilter } : {}),
            ...(product.objectPosition ? { objectPosition: product.objectPosition } : {}),
          }}
          className="w-full h-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 cursor-pointer"
        />

        {/* Top-left badge */}
        {product.badge && (
          <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#141213]/88 text-white text-[11px] font-semibold tracking-[0.1em] uppercase">
            {product.badge}
          </span>
        )}

        {/* Top-right wishlist button (44×44 touch target) */}
        <button
          type="button"
          onClick={() => onToggleWishlist(product.id)}
          className="absolute top-2 right-2 h-11 w-11 rounded-full bg-[#FCFBFA]/95 hover:bg-white shadow-[0_2px_8px_rgba(20,18,19,0.12)] flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
          aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              isWishlisted ? 'fill-[#4B1E22] text-[#4B1E22]' : 'text-[#2B2627]'
            }`}
          />
        </button>

        {/* Rating pill */}
        <div className="absolute bottom-3 left-3 inline-flex items-center gap-1 px-2 py-0.5 bg-[#FCFBFA]/95 text-[11px] font-semibold text-[#141213] tabular-nums rounded-sm">
          <span>{product.rating.toFixed(1)}</span>
          <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
        </div>

        {/* Desktop Hover & Keyboard Focus Quick Actions */}
        <div className="hidden lg:flex absolute inset-x-0 bottom-0 p-3 translate-y-full group-hover:translate-y-0 group-focus-within:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] bg-gradient-to-t from-black/65 via-black/30 to-transparent gap-2">
          <button
            type="button"
            onClick={handleQuickAdd}
            className={`flex-1 h-10 text-[11px] font-semibold tracking-[0.1em] uppercase inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              justAdded
                ? 'bg-emerald-700 text-white'
                : 'bg-[#FCFBFA] hover:bg-[#4B1E22] text-[#141213] hover:text-white'
            }`}
          >
            {justAdded ? <Check className="h-3.5 w-3.5" /> : <ShoppingBag className="h-3.5 w-3.5" />}
            <span>{justAdded ? 'Added' : 'Add to Bag'}</span>
          </button>
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="h-10 w-10 bg-[#FCFBFA] hover:bg-[#141213] text-[#141213] hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
            aria-label={`Quick view ${product.name}`}
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Product Metadata */}
      <div className="flex flex-col gap-1 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#4B1E22]">
            {product.brand}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[11px] text-[#524B4D]">
            <span
              className="h-2.5 w-2.5 rounded-full border border-neutral-300"
              style={{ backgroundColor: product.colorHex }}
            />
            {product.color}
          </span>
        </div>

        <h3 className="text-[14.5px] font-semibold text-[#141213] leading-snug">
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="text-left hover:text-[#4B1E22] transition-colors line-clamp-1 cursor-pointer"
          >
            {product.name}
          </button>
        </h3>

        <p className="text-[12.5px] text-[#524B4D] line-clamp-1">{product.fabric}</p>

        <div className="flex items-baseline flex-wrap gap-x-2 gap-y-0.5 mt-1 tabular-nums">
          <span className="text-[15px] font-bold text-[#141213]">
            ₹{product.price.toLocaleString('en-IN')}
          </span>
          <span className="text-[12.5px] text-[#665E60] line-through">
            ₹{product.mrp.toLocaleString('en-IN')}
          </span>
          <span className="text-[11.5px] font-semibold text-emerald-700">
            ({discountPct}% OFF)
          </span>
        </div>

        {/* Always-Visible Touch / Mobile Action Bar (fixes Sev 3 hover-only issue) */}
        <div className="flex lg:hidden gap-2 mt-3 pt-1">
          <button
            type="button"
            onClick={handleQuickAdd}
            className={`flex-1 h-10 text-[11.5px] font-semibold tracking-[0.08em] uppercase inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              justAdded
                ? 'bg-emerald-700 text-white'
                : 'bg-[#141213] text-white active:bg-[#4B1E22]'
            }`}
          >
            {justAdded ? <Check className="h-3.5 w-3.5" /> : <ShoppingBag className="h-3.5 w-3.5" />}
            <span>{justAdded ? 'Added' : 'Add'}</span>
          </button>
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="h-10 px-3 border border-neutral-300 text-[#141213] text-[11.5px] font-semibold hover:border-[#4B1E22] cursor-pointer"
          >
            Sizes
          </button>
        </div>
      </div>
    </article>
  )
}
