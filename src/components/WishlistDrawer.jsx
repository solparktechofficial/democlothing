import React from 'react'
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react'
import useDialogA11y from '../hooks/useDialogA11y'

export default function WishlistDrawer({
  isOpen,
  products,
  onClose,
  onRemove,
  onMoveToCart,
  onBrowseCatalog,
}) {
  useDialogA11y(isOpen, onClose)

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Wishlist"
        className="animate-slide-in-right w-full max-w-md bg-[#FCFBFA] h-full flex flex-col shadow-[var(--shadow-modal)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 h-16 border-b border-neutral-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="h-4 w-4 text-[#4B1E22] fill-[#4B1E22]" />
            <h2 className="text-[14px] font-semibold tabular-nums">
              Wishlist ({products.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="h-10 w-10 flex items-center justify-center text-[#524B4D] hover:text-[#141213] cursor-pointer"
            aria-label="Close wishlist"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {products.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <Heart className="h-11 w-11 text-neutral-300 mb-4" />
              <p className="font-serif text-2xl font-bold text-[#141213] mb-1.5">
                No saved items yet
              </p>
              <p className="text-[14px] text-[#524B4D] max-w-xs mb-6">
                Tap the heart icon on any Pathani suit, kurta, or thobe to keep it here for your shop visit.
              </p>
              <button
                type="button"
                onClick={onBrowseCatalog}
                className="h-11 px-6 bg-[#141213] hover:bg-[#4B1E22] text-white text-[13px] font-semibold active:scale-[0.97] transition-[background-color,transform] duration-150 cursor-pointer"
              >
                Browse collections
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-neutral-200">
              {products.map((item) => (
                <li key={item.id} className="py-4 flex gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    style={item.objectPosition ? { objectPosition: item.objectPosition } : undefined}
                    className="w-20 h-24 object-cover bg-[#F2EFEA] shrink-0"
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-[13.5px] font-semibold text-[#141213] line-clamp-1">
                          {item.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemove(item.id)}
                          className="h-8 w-8 -mr-2 flex items-center justify-center text-[#665E60] hover:text-red-700 cursor-pointer"
                          aria-label={`Remove ${item.name} from wishlist`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="text-[12px] text-[#524B4D]">{item.fabric}</p>
                      <p className="text-[14px] font-bold text-[#141213] mt-1 tabular-nums">
                        ₹{item.price.toLocaleString('en-IN')}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onMoveToCart(item)}
                      className="mt-2.5 h-9 w-full border border-[#141213] hover:bg-[#141213] hover:text-white text-[12px] font-semibold inline-flex items-center justify-center gap-1.5 active:scale-[0.98] transition-[background-color,color,transform] duration-150 cursor-pointer"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      Move to bag
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>
    </div>
  )
}
