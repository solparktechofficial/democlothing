import React from 'react'
import { Phone, MessageCircle, Navigation, ShoppingBag } from 'lucide-react'
import { BUSINESS_INFO } from '../data/alieData'

export default function MobileActionBar({ cartCount, onOpenCart }) {
  return (
    <nav
      aria-label="Quick store actions"
      className="lg:hidden fixed inset-x-0 bottom-0 z-30 bg-[#FCFBFA]/95 backdrop-blur-md border-t border-neutral-200 shadow-[0_-4px_16px_rgba(20,18,19,0.08)]"
    >
      <div className="grid grid-cols-4 h-16">
        <a
          href={`tel:+${BUSINESS_INFO.phoneRaw}`}
          className="flex flex-col items-center justify-center gap-1 text-[#141213] hover:text-[#4B1E22] transition-colors"
        >
          <Phone className="h-5 w-5" />
          <span className="text-[11px] font-semibold">Call</span>
        </a>

        <a
          href={`https://wa.me/${BUSINESS_INFO.phoneRaw}?text=${encodeURIComponent(
            'Hello ALIE! I would like to inquire about your latest Pathani Suits & custom tailoring.'
          )}`}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center justify-center gap-1 text-[#4B1E22] hover:text-[#351417] transition-colors"
        >
          <MessageCircle className="h-5 w-5" />
          <span className="text-[11px] font-semibold">WhatsApp</span>
        </a>

        <a
          href={BUSINESS_INFO.mapsUrl}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center justify-center gap-1 text-[#141213] hover:text-[#4B1E22] transition-colors"
        >
          <Navigation className="h-5 w-5" />
          <span className="text-[11px] font-semibold">Directions</span>
        </a>

        <button
          type="button"
          onClick={onOpenCart}
          className="relative flex flex-col items-center justify-center gap-1 text-[#141213] hover:text-[#4B1E22] transition-colors cursor-pointer"
        >
          <div className="relative">
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2 h-4 min-w-[16px] px-1 rounded-full bg-[#4B1E22] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            )}
          </div>
          <span className="text-[11px] font-semibold">Bag</span>
        </button>
      </div>
    </nav>
  )
}
