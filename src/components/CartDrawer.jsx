import React from 'react'
import { X, Trash2, Plus, Minus, ShoppingBag, MessageCircle, Banknote } from 'lucide-react'
import { BUSINESS_INFO } from '../data/alieData'
import useDialogA11y from '../hooks/useDialogA11y'

export default function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}) {
  useDialogA11y(isOpen, onClose)

  if (!isOpen) return null

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0)
  const mrpTotal = items.reduce((sum, item) => sum + item.mrp * item.qty, 0)
  const savings = mrpTotal - subtotal

  const whatsappSummary = items
    .map(
      (i) =>
        `• ${i.name} (Size ${i.size}) x${i.qty} = ₹${(i.price * i.qty).toLocaleString('en-IN')}`
    )
    .join('\n')

  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.phoneRaw}?text=${encodeURIComponent(
    `Hello ALIE EARN THE LOOK! I'd like to reserve these items for store pickup:\n\n${whatsappSummary}\n\nEstimated Total: ₹${subtotal.toLocaleString('en-IN')}\nPlease confirm availability at your Jogeshwari West store.`
  )}`

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Bag"
        className="animate-slide-in-right w-full max-w-md bg-[#FCFBFA] h-full flex flex-col shadow-[0_0_48px_rgba(20,18,19,0.22)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 h-16 border-b border-neutral-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-4 w-4 text-[#4B1E22]" />
            <h2 className="text-[13px] font-bold tracking-[0.12em] uppercase tabular-nums">
              Your Bag ({items.reduce((a, b) => a + b.qty, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="h-10 w-10 flex items-center justify-center text-[#524B4D] hover:text-[#141213] cursor-pointer"
            aria-label="Close bag"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="h-12 w-12 text-neutral-300 mb-4" />
              <p className="font-serif text-2xl font-bold text-[#141213] mb-1">
                Your bag is empty
              </p>
              <p className="text-[14px] text-[#524B4D] max-w-xs">
                Explore ALIE's Pathani suits, Arbi thobes, and tailored kurtas to reserve your look.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-neutral-200">
              {items.map((item) => (
                <li key={`${item.id}-${item.size}`} className="py-4 flex gap-4">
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
                          onClick={() => onRemove(item.id, item.size)}
                          className="h-8 w-8 -mr-2 flex items-center justify-center text-[#665E60] hover:text-red-700 cursor-pointer"
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="text-[12px] text-[#524B4D] mt-0.5">
                        Size: {item.size} · {item.color}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center border border-neutral-300 bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.size, -1)}
                          className="h-9 w-9 flex items-center justify-center hover:bg-[#F5F2EE] cursor-pointer"
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-8 text-center text-[13px] font-semibold tabular-nums">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.size, 1)}
                          className="h-9 w-9 flex items-center justify-center hover:bg-[#F5F2EE] cursor-pointer"
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="text-right tabular-nums">
                        <p className="text-[14px] font-bold text-[#141213]">
                          ₹{(item.price * item.qty).toLocaleString('en-IN')}
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-neutral-200 px-6 py-5 bg-[#F5F2EE] space-y-4">
            <div className="space-y-1.5 text-[13.5px] tabular-nums">
              <div className="flex justify-between text-[#524B4D]">
                <span>Total Sample MRP</span>
                <span>₹{mrpTotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-emerald-700 font-medium">
                <span>Store Discount</span>
                <span>−₹{savings.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between font-bold text-[15.5px] text-[#141213] pt-2 border-t border-neutral-300/70">
                <span>Estimated Total</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-3 bg-amber-50 border border-amber-200 text-[12px] text-amber-950 rounded-sm">
              <Banknote className="h-4 w-4 shrink-0 mt-0.5 text-amber-700" />
              <span>
                <strong>Reserve for Store Pickup (Cash Only):</strong> Sending your bag on WhatsApp does not charge you online. Pay in cash at Jogeshwari West.
              </span>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full h-12 bg-[#4B1E22] hover:bg-[#351417] text-white text-[12px] font-semibold tracking-[0.12em] uppercase inline-flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              Reserve via WhatsApp
            </a>

            <button
              type="button"
              onClick={onClear}
              className="w-full h-8 text-[11.5px] font-semibold text-[#524B4D] hover:text-[#141213] uppercase tracking-wider cursor-pointer"
            >
              Clear Bag
            </button>
          </div>
        )}
      </aside>
    </div>
  )
}
