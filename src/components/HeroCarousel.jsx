import React, { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { HERO_SLIDES } from '../data/alieData'

export default function HeroCarousel({ onSelectCategory, onNavigateStore }) {
  const [active, setActive] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [userPaused, setUserPaused] = useState(false)

  useEffect(() => {
    if (hovered || userPaused) return
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 6500)
    return () => clearInterval(timer)
  }, [hovered, userPaused])

  const slide = HERO_SLIDES[active]

  const prevSlide = () =>
    setActive((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
  const nextSlide = () => setActive((prev) => (prev + 1) % HERO_SLIDES.length)

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') prevSlide()
    if (e.key === 'ArrowRight') nextSlide()
  }

  return (
    <section
      id="top"
      aria-roledescription="carousel"
      aria-label="Featured ALIE collections"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="relative w-full h-[520px] sm:h-[580px] lg:h-[640px] bg-[#161213] overflow-hidden outline-none"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {HERO_SLIDES.map((s, idx) => (
        <div
          key={s.id}
          aria-hidden={idx !== active}
          className={`absolute inset-0 transition-opacity duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] ${
            idx === active ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
          }`}
        >
          <img
            src={s.image}
            alt={s.title.replace('\n', ' ')}
            loading={idx === 0 ? 'eager' : 'lazy'}
            fetchPriority={idx === 0 ? 'high' : 'auto'}
            decoding={idx === 0 ? 'sync' : 'async'}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#120A0B]/92 via-[#120A0B]/58 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#120A0B]/50 via-transparent to-transparent" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-20 max-w-[1380px] mx-auto px-6 sm:px-20 lg:px-24 h-full flex items-center">
        <div key={slide.id} className="max-w-xl text-[#FCFBFA]">
          {slide.eyebrow && (
            <p className="animate-fade-up text-[13px] font-medium text-[#F0CFD3] mb-3">
              {slide.eyebrow}
            </p>
          )}

          <h1
            className="animate-fade-up font-serif font-bold leading-[1.03] tracking-[-0.02em] whitespace-pre-line mb-5"
            style={{
              fontSize: 'clamp(2.75rem, 4.2vw + 1.2rem, 4.65rem)',
              animationDelay: '60ms',
            }}
          >
            {slide.title}
          </h1>

          <p
            className="animate-fade-up text-[15.5px] sm:text-[16.5px] leading-relaxed text-neutral-200 max-w-[44ch] mb-8"
            style={{ animationDelay: '120ms' }}
          >
            {slide.subtitle}
          </p>

          <div
            className="animate-fade-up flex flex-wrap items-center gap-3.5"
            style={{ animationDelay: '180ms' }}
          >
            <button
              type="button"
              onClick={() => {
                onSelectCategory(slide.categoryTarget)
                document
                  .getElementById('catalog-section')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="h-12 px-7 bg-[#FCFBFA] text-[#141213] text-[14px] font-semibold hover:bg-[#4B1E22] hover:text-white active:scale-[0.97] transition-[background-color,color,transform] duration-150 cursor-pointer"
            >
              {slide.cta}
            </button>

            <button
              type="button"
              onClick={onNavigateStore}
              className="h-12 px-6 border border-white/60 text-white text-[14px] font-medium hover:bg-white/12 active:scale-[0.97] transition-[background-color,transform] duration-150 cursor-pointer"
            >
              {slide.secondaryCta}
            </button>
          </div>
        </div>
      </div>

      {/* Left / Right Controls */}
      <button
        type="button"
        onClick={prevSlide}
        className="hidden sm:flex absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 h-11 w-11 rounded-full bg-black/40 hover:bg-[#4B1E22] text-white backdrop-blur-sm items-center justify-center active:scale-[0.94] transition-[background-color,transform] duration-150 cursor-pointer"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={nextSlide}
        className="hidden sm:flex absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 h-11 w-11 rounded-full bg-black/40 hover:bg-[#4B1E22] text-white backdrop-blur-sm items-center justify-center active:scale-[0.94] transition-[background-color,transform] duration-150 cursor-pointer"
        aria-label="Next slide"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Pagination Dots + Pause/Play */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {HERO_SLIDES.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setActive(idx)}
            className="h-8 px-1 flex items-center justify-center cursor-pointer"
            aria-label={`Go to slide ${idx + 1}: ${s.title.replace('\n', ' ')}`}
            aria-current={idx === active ? 'true' : undefined}
          >
            <span
              className={`h-1.5 rounded-full transition-[width,background-color] duration-250 ${
                idx === active ? 'w-9 bg-white' : 'w-2.5 bg-white/50 hover:bg-white/80'
              }`}
            />
          </button>
        ))}

        <button
          type="button"
          onClick={() => setUserPaused((v) => !v)}
          className="ml-1.5 h-8 w-8 rounded-full bg-black/35 hover:bg-black/60 text-white flex items-center justify-center active:scale-[0.94] transition-[background-color,transform] duration-150 cursor-pointer"
          aria-label={userPaused ? 'Play slideshow' : 'Pause slideshow'}
        >
          {userPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
        </button>
      </div>
    </section>
  )
}
