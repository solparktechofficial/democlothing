import React, { useState } from 'react'
import { Check, MessageCircle, Plus, ArrowLeft } from 'lucide-react'
import { OFFER_CONFIG } from '../data/alieData'
import { getDemoSurvey, saveSurveyAnswer, trackDemoEvent } from '../utils/demoMetrics'

const SOURCE_OPTIONS = ['Instagram', 'Google Maps', 'Friend', 'Walk-in']
const TIMING_OPTIONS = ['Today / tomorrow', 'This week', 'Upcoming function', 'Just browsing']

export default function PostReserveView({
  allProducts,
  items,
  whatsappUrl,
  estimatedTotal,
  onAcceptUpsell,
  onBackToBag,
}) {
  const initialSurvey = getDemoSurvey()
  const [source, setSource] = useState(initialSurvey.source)
  const [timing, setTiming] = useState(initialSurvey.timing)
  const [upsellAdded, setUpsellAdded] = useState(() =>
    items.some(
      (i) =>
        i.id === OFFER_CONFIG.postReserveOffer.productId &&
        i.unitPriceOverride === OFFER_CONFIG.postReserveOffer.offerPrice
    )
  )

  const offerProduct = allProducts.find(
    (p) => p.id === OFFER_CONFIG.postReserveOffer.productId
  )

  const handleSelectSource = (val) => {
    setSource(val)
    saveSurveyAnswer('source', val)
    trackDemoEvent('survey_source', { value: val })
  }

  const handleSelectTiming = (val) => {
    setTiming(val)
    saveSurveyAnswer('timing', val)
    trackDemoEvent('survey_timing', { value: val })
  }

  const handleAddOffer = () => {
    if (!offerProduct || upsellAdded) return
    onAcceptUpsell(offerProduct, OFFER_CONFIG.postReserveOffer.offerPrice)
    setUpsellAdded(true)
    trackDemoEvent('upsell_accept', {
      productId: offerProduct.id,
      offerPrice: OFFER_CONFIG.postReserveOffer.offerPrice,
    })
  }

  return (
    <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
      <div className="flex items-start gap-3 p-4 bg-emerald-50 border border-emerald-200 rounded-sm">
        <div className="h-8 w-8 rounded-full bg-emerald-700 text-white flex items-center justify-center shrink-0">
          <Check className="h-4 w-4" />
        </div>
        <div>
          <h3 className="text-[14.5px] font-semibold text-emerald-950">
            Reservation ready for WhatsApp
          </h3>
          <p className="text-[12.5px] text-emerald-900 mt-0.5 leading-relaxed">
            Estimated total: <strong className="tabular-nums">₹{estimatedTotal.toLocaleString('en-IN')}</strong>. Pay in cash when you pick up at Jogeshwari West.
          </p>
        </div>
      </div>

      {/* Item #6: One more offer right after reserve action */}
      {offerProduct && (
        <div className="border border-[#4B1E22]/30 bg-[#F5F2EE] p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[12px] font-semibold text-[#4B1E22]">
              One more offer with your pickup
            </p>
            {OFFER_CONFIG.isDemoOffer && (
              <span className="text-[11px] text-[#665E60]">Sample offer</span>
            )}
          </div>

          <div className="flex gap-3.5 items-center">
            <img
              src={offerProduct.image}
              alt={offerProduct.name}
              className="h-20 w-16 object-cover bg-white shrink-0"
            />
            <div className="flex-1 min-w-0">
              <p className="text-[13.5px] font-semibold text-[#141213] line-clamp-1">
                {offerProduct.name}
              </p>
              <p className="text-[12px] text-[#524B4D] mt-0.5">{offerProduct.fabric}</p>
              <div className="flex items-baseline gap-2 mt-1 tabular-nums">
                <span className="text-[14.5px] font-bold text-[#141213]">
                  ₹{OFFER_CONFIG.postReserveOffer.offerPrice.toLocaleString('en-IN')}
                </span>
                <span className="text-[12px] text-[#665E60] line-through">
                  ₹{offerProduct.price.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAddOffer}
            disabled={upsellAdded}
            className={`w-full h-10 text-[12.5px] font-semibold inline-flex items-center justify-center gap-1.5 active:scale-[0.98] transition-[background-color,color,transform] duration-150 ${
              upsellAdded
                ? 'bg-emerald-700 text-white cursor-default'
                : 'bg-[#141213] hover:bg-[#4B1E22] text-white cursor-pointer'
            }`}
          >
            {upsellAdded ? (
              <>
                <Check className="h-3.5 w-3.5" />
                Added to reservation
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" />
                Add to reservation (₹{OFFER_CONFIG.postReserveOffer.offerPrice})
              </>
            )}
          </button>
        </div>
      )}

      {/* Item #7: Two quick thank-you questions */}
      <div className="border border-neutral-200 bg-white p-4 space-y-5">
        <div>
          <p className="text-[13px] font-semibold text-[#141213] mb-2.5">
            1. How did you find ALIE?
          </p>
          <div className="flex flex-wrap gap-2">
            {SOURCE_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => handleSelectSource(opt)}
                className={`h-9 px-3 text-[12px] font-medium border active:scale-[0.96] transition-[background-color,color,border-color,transform] duration-150 cursor-pointer ${
                  source === opt
                    ? 'bg-[#4B1E22] border-[#4B1E22] text-white'
                    : 'border-neutral-300 text-[#2B2627] hover:border-[#141213]'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[13px] font-semibold text-[#141213] mb-2.5">
            2. When do you need it?
          </p>
          <div className="flex flex-wrap gap-2">
            {TIMING_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => handleSelectTiming(opt)}
                className={`h-9 px-3 text-[12px] font-medium border active:scale-[0.96] transition-[background-color,color,border-color,transform] duration-150 cursor-pointer ${
                  timing === opt
                    ? 'bg-[#4B1E22] border-[#4B1E22] text-white'
                    : 'border-neutral-300 text-[#2B2627] hover:border-[#141213]'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        {(source || timing) && (
          <p className="text-[12px] text-emerald-700 font-medium">
            Saved, thank you.
          </p>
        )}
      </div>

      <div className="space-y-2.5 pt-1">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="w-full h-12 bg-[#4B1E22] hover:bg-[#351417] text-white text-[13.5px] font-semibold inline-flex items-center justify-center gap-2 active:scale-[0.98] transition-[background-color,transform] duration-150"
        >
          <MessageCircle className="h-4 w-4" />
          Open updated WhatsApp message
        </a>

        <button
          type="button"
          onClick={onBackToBag}
          className="w-full h-10 text-[12.5px] font-medium text-[#524B4D] hover:text-[#141213] inline-flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to bag
        </button>
      </div>
    </div>
  )
}
