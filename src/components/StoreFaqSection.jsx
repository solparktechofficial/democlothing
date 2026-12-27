import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { BUSINESS_INFO } from '../data/alieData'

const FAQS = [
  {
    q: 'Do you take UPI or card payments at the shop?',
    a: `In-store purchases are cash only. Message us on WhatsApp (${BUSINESS_INFO.phoneIntl}) before visiting if you have questions about large custom orders.`,
  },
  {
    q: 'How does custom tailoring work?',
    a: 'Come to the Amrut Nagar, Jogeshwari West shop to pick your fabric, collar, and cuff style. We take your measurements on the spot for Pathani suits, kurtas, and Arbi thobes.',
  },
  {
    q: 'When are you open on Friday and Sunday?',
    a: 'Friday hours are 2:00 PM to 10:00 PM and Sunday hours are 11:30 AM to 10:00 PM. Monday to Thursday and Saturday are 11:00 AM to 10:00 PM.',
  },
  {
    q: 'What happens when I tap "Reserve on WhatsApp"?',
    a: 'Nothing is charged online. Your bag list opens in WhatsApp so you can send the sizes and styles you want ALIE to check and hold for your visit.',
  },
]

export default function StoreFaqSection() {
  const [openIdx, setOpenIdx] = useState(0)

  return (
    <section className="py-14 sm:py-16 bg-[#F5F2EE] border-t border-neutral-200/80">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#141213] mb-8">
          Common questions
        </h2>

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
                    className={`h-4 w-4 text-[#4B1E22] shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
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
