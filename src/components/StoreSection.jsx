import React from 'react'
import {
  MapPin,
  Phone,
  Clock,
  Navigation,
  Instagram,
  Banknote,
  MessageCircle,
  TrendingUp,
  Scissors,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { BUSINESS_INFO } from '../data/alieData'

export default function StoreSection() {
  const todayName = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(new Date())

  return (
    <section id="store-section" className="py-16 sm:py-20 bg-[#FCFBFA]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left: Store Photo + Key Facts */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="relative overflow-hidden aspect-[4/3] bg-[#141213]">
              <img
                src="./images/storefront-showcase.webp"
                alt="ALIE shop interior in Jogeshwari West"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="font-serif text-2xl font-bold">
                  ALIE, Amrut Nagar
                </p>
                <p className="text-[12.5px] text-neutral-200 mt-0.5">
                  Jogeshwari West, Mumbai 400102
                </p>
              </div>
            </div>

            <div className="bg-[#F5F2EE] border border-neutral-200 p-6 flex-1 flex flex-col justify-between gap-4">
              <div>
                <h3 className="text-[14px] font-semibold text-[#141213] mb-3.5">
                  What we do at ALIE
                </h3>
                <ul className="space-y-3 text-[14px] text-[#2B2627]">
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck className="h-4.5 w-4.5 text-[#4B1E22] shrink-0 mt-0.5" />
                    <span>
                      <strong>Direct manufacturer:</strong> Pathani suits, kurtas, and everyday wear stitched in-house.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Scissors className="h-4.5 w-4.5 text-[#4B1E22] shrink-0 mt-0.5" />
                    <span>
                      <strong>Custom tailoring:</strong> Pick your measurements, collar, and cuff style at the shop.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Sparkles className="h-4.5 w-4.5 text-[#4B1E22] shrink-0 mt-0.5" />
                    <span>
                      <strong>Quality fabrics:</strong> Stitched for daily comfort and long wear.
                    </span>
                  </li>
                </ul>
              </div>

              <details className="pt-3 border-t border-neutral-300/70">
                <summary className="text-[12.5px] font-semibold text-[#4B1E22] cursor-pointer hover:underline list-none inline-flex items-center gap-1">
                  Read the full Google Business Profile description
                </summary>
                <p className="text-[14px] leading-relaxed text-[#524B4D] max-w-prose mt-3">
                  {BUSINESS_INFO.description}
                </p>
              </details>
            </div>
          </div>

          {/* Right: Complete Google Business Profile Details */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#141213] mb-2">
                Visit the shop
              </h2>
              <p className="text-[15.5px] leading-relaxed text-[#524B4D] max-w-prose mb-6">
                Walk in for ready-made Pathani suits, kurtas, and Arbi thobes, or get measured for a custom fit.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="p-4 border border-neutral-200 bg-white">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-[#4B1E22] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-[13px] font-semibold text-[#141213] mb-1">
                        Address
                      </h3>
                      <p className="text-[13.5px] text-[#2B2627] leading-relaxed">
                        {BUSINESS_INFO.address.line1}, {BUSINESS_INFO.address.area},{' '}
                        {BUSINESS_INFO.address.city}, {BUSINESS_INFO.address.state}{' '}
                        {BUSINESS_INFO.address.pincode}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 border border-neutral-200 bg-white">
                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-[#4B1E22] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-[13px] font-semibold text-[#141213] mb-1">
                        Phone and Instagram
                      </h3>
                      <a
                        href={`tel:+${BUSINESS_INFO.phoneRaw}`}
                        className="block text-[14.5px] font-bold text-[#141213] hover:text-[#4B1E22] tabular-nums"
                      >
                        {BUSINESS_INFO.phoneIntl}
                      </a>
                      <a
                        href={BUSINESS_INFO.instagram.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-[12.5px] text-[#524B4D] hover:text-[#4B1E22] mt-1"
                      >
                        <Instagram className="h-3.5 w-3.5" />
                        {BUSINESS_INFO.instagram.handle} ({BUSINESS_INFO.instagram.followers})
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 px-4 py-3 bg-amber-50 border border-amber-200 mb-6 text-[13.5px] text-amber-950">
                <Banknote className="h-5 w-5 text-amber-700 shrink-0" />
                <span>
                  <strong>Payment info:</strong> {BUSINESS_INFO.paymentNote}.
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="border border-neutral-200 bg-white p-5">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#141213]">
                      <Clock className="h-4 w-4 text-[#4B1E22]" />
                      Opening hours
                    </h3>
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 bg-emerald-50 text-emerald-800 rounded-full">
                      Open daily
                    </span>
                  </div>
                  <ul className="space-y-1.5 text-[13px] tabular-nums">
                    {BUSINESS_INFO.hours.map((row) => {
                      const isToday = row.day === todayName
                      return (
                        <li
                          key={row.day}
                          className={`flex justify-between gap-2 px-2 py-1 -mx-2 rounded-sm ${
                            isToday ? 'bg-[#4B1E22]/8 font-semibold text-[#4B1E22]' : ''
                          }`}
                        >
                          <span className={isToday ? 'text-[#4B1E22]' : 'text-[#524B4D]'}>
                            {row.day} {isToday && '(Today)'}
                          </span>
                          <span className={isToday ? 'text-[#4B1E22]' : 'text-[#141213] font-medium'}>
                            {row.time}
                          </span>
                        </li>
                      )
                    })}
                  </ul>
                  <p className="text-[11.5px] text-[#665E60] mt-3">
                    {BUSINESS_INFO.hoursUpdatedNote}
                  </p>
                </div>

                <div className="border border-neutral-200 bg-white p-5">
                  <h3 className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#141213] mb-3">
                    <TrendingUp className="h-4 w-4 text-[#4B1E22]" />
                    Popular times
                  </h3>
                  <div className="space-y-2.5 tabular-nums">
                    {BUSINESS_INFO.popularTimes.map((pt) => (
                      <div key={pt.day} className="flex items-center gap-2.5 text-[12.5px]">
                        <span className="w-9 font-semibold text-[#2B2627]">{pt.day}</span>
                        <div className="flex-1 h-2 bg-[#F2EFEA] rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#4B1E22] rounded-full"
                            style={{ width: `${pt.score}%` }}
                          />
                        </div>
                        <span className="w-16 text-right text-[11.5px] text-[#524B4D]">
                          {pt.peak}
                        </span>
                      </div>
                    ))}
                  </div>
                  <p className="text-[11.5px] text-[#665E60] mt-3">
                    Busiest Tue and Wed evenings around 7 PM
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 min-w-[180px] h-12 bg-[#141213] hover:bg-[#4B1E22] text-white text-[13.5px] font-semibold inline-flex items-center justify-center gap-2 active:scale-[0.98] transition-[background-color,transform] duration-150"
              >
                <Navigation className="h-4 w-4" />
                Get directions
              </a>
              <a
                href={`https://wa.me/${BUSINESS_INFO.phoneRaw}?text=${encodeURIComponent(
                  'Hello ALIE! I would like to book a custom tailoring fitting at your Jogeshwari West shop.'
                )}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 min-w-[180px] h-12 border border-[#4B1E22] text-[#4B1E22] hover:bg-[#4B1E22] hover:text-white text-[13.5px] font-semibold inline-flex items-center justify-center gap-2 active:scale-[0.98] transition-[background-color,color,transform] duration-150"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp shop
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
