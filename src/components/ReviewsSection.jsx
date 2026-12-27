import React from 'react'
import { Star, Quote, ExternalLink, Heart } from 'lucide-react'
import { BUSINESS_INFO, GOOGLE_REVIEWS } from '../data/alieData'

export default function ReviewsSection() {
  return (
    <section id="reviews-section" className="bg-[#F5F2EE] py-16 sm:py-20 border-y border-neutral-200">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-[12px] font-bold tracking-[0.18em] uppercase text-[#4B1E22] mb-2">
              Verified Google Reviews
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#141213]">
              Trusted by Customers Across Mumbai
            </h2>
          </div>

          <div className="flex items-center gap-5 bg-[#FCFBFA] px-5 py-3.5 border border-neutral-200 shadow-[0_1px_2px_rgba(20,18,19,0.04)]">
            <div className="text-center pr-5 border-r border-neutral-200 tabular-nums">
              <p className="font-serif text-4xl font-bold text-[#141213] leading-none">
                {BUSINESS_INFO.rating.toFixed(1)}
              </p>
              <div className="flex items-center justify-center gap-0.5 mt-1.5" aria-label="5 out of 5 stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>
            </div>
            <div>
              <p className="text-[13.5px] font-semibold text-[#141213] tabular-nums">
                {BUSINESS_INFO.totalReviews} Google Reviews
              </p>
              <p className="text-[12px] text-[#524B4D]">100% 5-star ratings</p>
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#4B1E22] hover:underline mt-1"
              >
                Read on Google Maps <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Highlighted Written Reviews */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
          {GOOGLE_REVIEWS.filter((r) => r.text).map((review) => (
            <article
              key={review.id}
              className="bg-[#FCFBFA] border border-neutral-200 p-6 flex flex-col justify-between hover:border-[#4B1E22]/50 transition-colors shadow-[0_1px_2px_rgba(20,18,19,0.04)]"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote className="h-5 w-5 text-[#4B1E22]/25" aria-hidden="true" />
                </div>

                <p className="text-[15px] leading-relaxed text-[#1E1A1B] mb-5 max-w-prose">
                  “{review.text}”
                </p>
              </div>

              <div className="pt-4 border-t border-neutral-200/70 flex items-center justify-between gap-2">
                <div>
                  <p className="text-[13.5px] font-semibold text-[#141213] capitalize">
                    {review.author}
                  </p>
                  <p className="text-[12px] text-[#524B4D]">
                    {review.meta} · {review.timeAgo}
                  </p>
                </div>
                {review.likes > 0 && (
                  <span className="inline-flex items-center gap-1 text-[12px] text-[#524B4D] tabular-nums">
                    <Heart className="h-3.5 w-3.5 fill-[#4B1E22] text-[#4B1E22]" />
                    {review.likes}
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Rating-Only Verified Reviewers Strip */}
        <div className="bg-[#FCFBFA] border border-neutral-200 px-5 py-4 flex flex-wrap items-center gap-x-6 gap-y-2">
          <span className="text-[11.5px] font-bold tracking-[0.12em] uppercase text-[#524B4D]">
            Also rated 5.0★ by:
          </span>
          {GOOGLE_REVIEWS.filter((r) => !r.text).map((review) => (
            <div key={review.id} className="inline-flex items-center gap-1.5 text-[13px] text-[#141213]">
              <span className="font-medium">{review.author}</span>
              <span className="text-amber-500 text-[12px]" aria-hidden="true">★★★★★</span>
              <span className="text-[12px] text-[#665E60]">({review.timeAgo})</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
