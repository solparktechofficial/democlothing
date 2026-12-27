import React from 'react'
import { Instagram, MapPin, Phone, Star } from 'lucide-react'
import AlieLogo from './AlieLogo'
import { BUSINESS_INFO, CATEGORIES } from '../data/alieData'

export default function Footer({ onSelectCategory }) {
  return (
    <footer className="bg-[#141213] text-neutral-300 pb-16 lg:pb-0">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <AlieLogo variant="light" />
          <p className="text-[13.5px] leading-relaxed text-neutral-300 mt-4 max-w-xs">
            Manufacturer &amp; retailer of premium men's Pathani suits, kurtas, Arbi thobes,
            contemporary wear, and custom-tailored outfits in Mumbai.
          </p>
          <div className="inline-flex items-center gap-1.5 mt-4 px-2.5 py-1 bg-white/10 text-amber-300 text-[12px] font-semibold tabular-nums">
            <Star className="h-3.5 w-3.5 fill-amber-300" />
            {BUSINESS_INFO.rating.toFixed(1)} · {BUSINESS_INFO.totalReviews} Google Reviews
          </div>
        </div>

        <div>
          <h3 className="text-[12px] font-bold tracking-[0.16em] uppercase text-white mb-4">
            Shop Collections
          </h3>
          <ul className="space-y-2.5 text-[13.5px]">
            {CATEGORIES.map((cat) => (
              <li key={cat.id}>
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory(cat.id)
                    document
                      .getElementById('catalog-section')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className="text-neutral-300 hover:text-white transition-colors cursor-pointer"
                >
                  {cat.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[12px] font-bold tracking-[0.16em] uppercase text-white mb-4">
            Flagship Store
          </h3>
          <ul className="space-y-3 text-[13.5px] text-neutral-300">
            <li className="flex items-start gap-2.5">
              <MapPin className="h-4 w-4 text-[#F0CFD3] shrink-0 mt-0.5" />
              <span>
                {BUSINESS_INFO.address.line1}, {BUSINESS_INFO.address.area}, Mumbai{' '}
                {BUSINESS_INFO.address.pincode}
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 text-[#F0CFD3] shrink-0" />
              <a
                href={`tel:+${BUSINESS_INFO.phoneRaw}`}
                className="hover:text-white transition-colors tabular-nums"
              >
                {BUSINESS_INFO.phoneIntl}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Instagram className="h-4 w-4 text-[#F0CFD3] shrink-0" />
              <a
                href={BUSINESS_INFO.instagram.url}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                {BUSINESS_INFO.instagram.handle}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-[12px] font-bold tracking-[0.16em] uppercase text-white mb-4">
            Hours &amp; Payments
          </h3>
          <p className="text-[13.5px] text-neutral-300 leading-relaxed mb-3 tabular-nums">
            Mon–Thu &amp; Sat: 11 AM – 10 PM
            <br />
            Friday: 2 PM – 10 PM
            <br />
            Sunday: 11:30 AM – 10 PM
          </p>
          <p className="text-[12.5px] text-amber-200 font-medium">
            In-Store: {BUSINESS_INFO.paymentNote}
          </p>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[12px] text-neutral-300">
          <p>© {new Date().getFullYear()} {BUSINESS_INFO.fullName}. Demo storefront concept.</p>
          <p>Sample pricing shown for client presentation · Real details sourced from Google.</p>
        </div>
      </div>
    </footer>
  )
}
