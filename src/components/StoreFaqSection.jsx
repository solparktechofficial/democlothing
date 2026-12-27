import React, { useState } from 'react'
import { ChevronDown, HelpCircle } from 'lucide-react'
import { BUSINESS_INFO } from '../data/alieData'

const FAQS = [
  {
    q: 'Do you accept UPI, cards, or online payments at the store?',
    a: `Currently, in-store purchases follow a "${BUSINESS_INFO.paymentNote}" policy. Please message us on WhatsApp (${BUSINESS_INFO.phoneIntl}) before visiting if you have questions about large custom orders.`,
  },
  {
    q: 'How does custom-made tailoring & sizing work?',
    a: 'Visit our Amrut Nagar, Jogeshwari West shop for personalized measurements, fabric selection, collar/cuff styling, and tailored fittings for Pathani suits, kurtas, and Arbi thobes.',
  },
  {
    q: 'What are your Friday and Sunday opening hours?',
    a: 'We open slightly later on Fridays (2:00 PM – 10:00 PM) and Sundays (11:30 AM – 10:00 PM). Monday through Thursday and Saturday are 11:00 AM – 10:00 PM.',
  },
  {
    q: 'How does "Reserve via WhatsApp" on this demo website work?',
    a: 'Add your preferred styles and sizes to your Bag, then tap "Reserve via WhatsApp" to send your exact list straight to ALIE so the team can confirm stock and hold pieces for your store visit.',
  },
]

export default function StoreFaqSection() {
  const [openIdx, setOpenIdx] = useState(0)

  return (
    <section className="py-14 sm:py-16 bg-[#F5F2EE] border-t border-neutral-200/80">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <p className="inline-flex items-center gap-1.5 text-[12px] font-bold tracking-[0.18em] uppercase text-[#4B1E22] mb-2">
            <HelpCircle className="h-3.5 w-3.5" />
            Before You Visit
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#141213]">
            Store Policies &amp; FAQ
          </h2>
        </div>

        <div className="bg-[#FCFBFA] border border-neutral-200 divide-y divide-neutral-200">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left hover:bg-[#F5F2EE]/60 transition-colors cursor-pointer"
                >
                  <span className="text-[15px] font-semibold text-[#141213]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#4B1E22] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 text-[15px] leading-relaxed text-[#524B4D] max-w-prose">
                    {item.a}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
