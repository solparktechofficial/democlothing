import React, { useState, useEffect } from 'react'
import { X, Trash2, Plus, Minus, ShoppingBag, MessageCircle, Banknote, Check } from 'lucide-react'
import { BUSINESS_INFO, OFFER_CONFIG } from '../data/alieData'
import useDialogA11y from '../hooks/useDialogA11y'
import PostReserveView from './PostReserveView'
import { trackDemoEvent } from '../utils/demoMetrics'

export default function CartDrawer({
  isOpen,
  items,
  allProducts = [],
  onClose,
  onAddToCart,
  onUpdateQty,
  onRemove,
  onClear,
  onBrowseCatalog,
}) {
  const [showPostReserve, setShowPostReserve] = useState(false)

  useDialogA11y(isOpen, onClose)

  useEffect(() => {
    if (!isOpen) setShowPostReserve(false)
  }, [isOpen])

  if (!isOpen) return null

  const getLineUnitPrice = (item) =>
    typeof item.unitPriceOverride === 'number' ? item.unitPriceOverride : item.price

  const subtotal = items.reduce((sum, item) => sum + getLineUnitPrice(item) * item.qty, 0)
  const mrpTotal = items.reduce((sum, item) => sum + item.mrp * item.qty, 0)
  const bundleThreshold = OFFER_CONFIG.bundleThreshold
  const remainingForBundle = Math.max(0, bundleThreshold - subtotal)
  const progressPct = Math.min(100, Math.round((subtotal / bundleThreshold) * 100))
  const bundleUnlocked = subtotal >= bundleThreshold && items.length > 0
  const bundleDiscount = bundleUnlocked
    ? Math.round(subtotal * (OFFER_CONFIG.bundleDiscountPct / 100))
    : 0
  const finalTotal = subtotal - bundleDiscount
  const savings = mrpTotal - finalTotal

  // Up to 2 add-ons not already in bag
  const inBagIds = new Set(items.map((i) => i.id))
  const addOns = allProducts
    .filter((p) => !inBagIds.has(p.id))
    .sort((a, b) => a.price - b.price)
    .slice(0, 2)

  const whatsappSummary = items
    .map(
      (i) =>
        `• ${i.name} (Size ${i.size}) x${i.qty} = ₹${(getLineUnitPrice(i) * i.qty).toLocaleString('en-IN')}`
    )
    .join('\n')

  const bundleLine = bundleUnlocked
    ? `\nBundle discount (10%): −₹${bundleDiscount.toLocaleString('en-IN')}`
    : ''

  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.phoneRaw}?text=${encodeURIComponent(
    `Hello ALIE EARN THE LOOK! I'd like to reserve these items for Jogeshwari West store pickup:\n\n${whatsappSummary}${bundleLine}\n\nEstimated total: ₹${finalTotal.toLocaleString('en-IN')}\nPlease confirm availability.`
  )}`

  const handleReserveClick = () => {
    trackDemoEvent('reserve_click', {
      itemCount: items.reduce((a, b) => a + b.qty, 0),
      subtotal,
      bundleDiscount,
      finalTotal,
    })
    setShowPostReserve(true)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        className="animate-slide-in-right w-full max-w-md bg-[#FCFBFA] h-full flex flex-col shadow-[var(--shadow-modal)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header — destructive Clear bag sits far from primary CTA (Tip 5) */}
        <div className="px-6 h-16 border-b border-neutral-200 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-4 w-4 text-[#4B1E22]" />
            <h2 className="text-[14px] font-semibold tabular-nums">
              {showPostReserve
                ? 'Reservation summary'
                : `Your bag (${items.reduce((a, b) => a + b.qty, 0)})`}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {items.length > 0 && !showPostReserve && (
              <button
                type="button"
                onClick={onClear}
                className="h-9 px-2.5 text-[12px] font-medium text-[#665E60] hover:text-red-700 cursor-pointer"
              >
                Clear bag
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="h-10 w-10 flex items-center justify-center text-[#524B4D] hover:text-[#141213] cursor-pointer"
              aria-label="Close bag"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {showPostReserve ? (
          <PostReserveView
            allProducts={allProducts}
            items={items}
            whatsappUrl={whatsappUrl}
            estimatedTotal={finalTotal}
            onAcceptUpsell={(offerProduct, offerPrice) =>
              onAddToCart(offerProduct, offerProduct.sizes[0], 1, offerPrice)
            }
            onBackToBag={() => setShowPostReserve(false)}
          />
        ) : (
          <>
            {/* Item #4: 10% bundle discount progress bar at ₹4,000 */}
            {items.length > 0 && (
              <div className="px-6 py-3.5 bg-[#F5F2EE] border-b border-neutral-200 shrink-0">
                <div className="flex items-center justify-between gap-2 text-[12.5px] mb-2">
                  {bundleUnlocked ? (
                    <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-800">
                      <Check className="h-4 w-4" />
                      {OFFER_CONFIG.bundleLabel} unlocked (−₹{bundleDiscount.toLocaleString('en-IN')})
                    </span>
                  ) : (
                    <span className="text-[#141213] tabular-nums">
                      Add <strong>₹{remainingForBundle.toLocaleString('en-IN')}</strong> more for{' '}
                      <strong>{OFFER_CONFIG.bundleLabel}</strong>
                    </span>
                  )}
                  {OFFER_CONFIG.isDemoOffer && (
                    <span className="text-[11px] text-[#665E60] shrink-0">Sample offer</span>
                  )}
                </div>
                <div className="h-2 bg-white border border-neutral-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-[width,background-color] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] rounded-full ${
                      bundleUnlocked ? 'bg-emerald-600' : 'bg-[#4B1E22]'
                    }`}
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="h-11 w-11 text-neutral-300 mb-4" />
                  <p className="font-serif text-2xl font-bold text-[#141213] mb-1.5">
                    Your bag is empty
                  </p>
                  <p className="text-[14px] text-[#524B4D] max-w-xs mb-6">
                    Add Pathani suits, kurtas, or Arbi thobes to send a pickup reservation on WhatsApp.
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
                <div className="space-y-6">
                  <ul className="divide-y divide-neutral-200">
                    {items.map((item) => {
                      const unitPrice = getLineUnitPrice(item)
                      return (
                        <li
                          key={`${item.id}-${item.size}-${item.unitPriceOverride ?? 'std'}`}
                          className="py-4 first:pt-0 flex gap-4"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            style={
                              item.objectPosition ? { objectPosition: item.objectPosition } : undefined
                            }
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
                                  onClick={() =>
                                    onRemove(item.id, item.size, item.unitPriceOverride)
                                  }
                                  className="h-8 w-8 -mr-2 flex items-center justify-center text-[#665E60] hover:text-red-700 cursor-pointer"
                                  aria-label={`Remove ${item.name}`}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>
                              <p className="text-[12px] text-[#524B4D] mt-0.5">
                                Size: {item.size} · {item.color}
                              </p>
                              {typeof item.unitPriceOverride === 'number' &&
                                item.unitPriceOverride < item.price && (
                                  <p className="text-[11px] font-semibold text-emerald-700 mt-0.5 tabular-nums">
                                    Bundle/offer price: ₹{unitPrice.toLocaleString('en-IN')} each
                                  </p>
                                )}
                            </div>

                            <div className="flex items-center justify-between mt-3">
                              <div className="inline-flex items-center border border-neutral-300 bg-white">
                                <button
                                  type="button"
                                  onClick={() =>
                                    onUpdateQty(item.id, item.size, -1, item.unitPriceOverride)
                                  }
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
                                  onClick={() =>
                                    onUpdateQty(item.id, item.size, 1, item.unitPriceOverride)
                                  }
                                  className="h-9 w-9 flex items-center justify-center hover:bg-[#F5F2EE] cursor-pointer"
                                  aria-label={`Increase quantity of ${item.name}`}
                                >
                                  <Plus className="h-3.5 w-3.5" />
                                </button>
                              </div>

                              <div className="text-right tabular-nums">
                                <p className="text-[14px] font-bold text-[#141213]">
                                  ₹{(unitPrice * item.qty).toLocaleString('en-IN')}
                                </p>
                              </div>
                            </div>
                          </div>
                        </li>
                      )
                    })}
                  </ul>

                  {/* Item #4: One-tap add-ons inside cart */}
                  {addOns.length > 0 && (
                    <div className="pt-4 border-t border-neutral-200">
                      <p className="text-[12.5px] font-semibold text-[#141213] mb-3">
                        Add with your pickup
                      </p>
                      <div className="grid grid-cols-1 gap-2.5">
                        {addOns.map((addon) => (
                          <div
                            key={addon.id}
                            className="flex items-center gap-3 p-2.5 bg-white border border-neutral-200"
                          >
                            <img
                              src={addon.image}
                              alt={addon.name}
                              className="h-14 w-12 object-cover bg-[#F2EFEA] shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="text-[12.5px] font-semibold text-[#141213] line-clamp-1">
                                {addon.name}
                              </p>
                              <p className="text-[12px] text-[#524B4D] tabular-nums">
                                ₹{addon.price.toLocaleString('en-IN')}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                onAddToCart(addon, addon.sizes[0], 1, null)
                                trackDemoEvent('addon_add', { productId: addon.id })
                              }}
                              className="h-9 px-3 border border-[#141213] hover:bg-[#141213] hover:text-white text-[12px] font-semibold inline-flex items-center gap-1 shrink-0 active:scale-[0.96] transition-[background-color,color,transform] duration-150 cursor-pointer"
                            >
                              <Plus className="h-3.5 w-3.5" />
                              Add
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-neutral-200 px-6 py-5 bg-[#F5F2EE] space-y-4 shrink-0">
                <div className="space-y-1.5 text-[13.5px] tabular-nums">
                  <div className="flex justify-between text-[#524B4D]">
                    <span>Sample MRP total</span>
                    <span>₹{mrpTotal.toLocaleString('en-IN')}</span>
                  </div>
                  {bundleUnlocked && (
                    <div className="flex justify-between text-emerald-700 font-medium">
                      <span>10% bundle discount (₹4,000+)</span>
                      <span>−₹{bundleDiscount.toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-emerald-700 font-medium">
                    <span>Total savings</span>
                    <span>−₹{savings.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between font-bold text-[15.5px] text-[#141213] pt-2 border-t border-neutral-300/70">
                    <span>Estimated total</span>
                    <span>₹{finalTotal.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-3 bg-amber-50 border border-amber-200 text-[12px] text-amber-950 rounded-sm">
                  <Banknote className="h-4 w-4 shrink-0 mt-0.5 text-amber-700" />
                  <span>
                    <strong>Jogeshwari West store pickup (cash only):</strong> Nothing is charged online. Reserve on WhatsApp and pay in cash at pickup.
                  </span>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={handleReserveClick}
                  className="w-full h-12 bg-[#4B1E22] hover:bg-[#351417] text-white text-[13.5px] font-semibold inline-flex items-center justify-center gap-2 active:scale-[0.98] transition-[background-color,transform] duration-150"
                >
                  <MessageCircle className="h-4 w-4" />
                  Reserve on WhatsApp (₹{finalTotal.toLocaleString('en-IN')})
                </a>
              </div>
            )}
          </>
        )}
      </aside>
    </div>
  )
}
