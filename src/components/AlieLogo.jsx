import React from 'react'

export default function AlieLogo({ variant = 'dark', compact = false }) {
  const isLight = variant === 'light'

  return (
    <div className="flex items-center gap-2.5 select-none">
      {/* Minimalist hat-wearing gentleman silhouette emblem echoing ALIE's storefront signboard */}
      <div
        className={`flex items-center justify-center rounded-sm transition-colors ${
          compact ? 'h-9 w-9' : 'h-10 w-10'
        } ${
          isLight
            ? 'bg-white/10 border border-white/25 text-white'
            : 'bg-[#4B1E22] text-white'
        }`}
      >
        <svg
          viewBox="0 0 36 36"
          fill="currentColor"
          className={compact ? 'h-6 w-6' : 'h-7 w-7'}
          aria-hidden="true"
        >
          <path d="M12.5 13.5c0-3.2 2.4-5.2 5.6-5.2 2.8 0 4.8 1.5 5.3 4.1l.4 1.1H12.5z" />
          <path d="M6.5 14.3c4.2-1.1 17.5-1.1 23 0 .8.2.8 1.3-.1 1.4-6.3.7-16.4.7-22.8 0-.9-.1-.9-1.2-.1-1.4z" />
          <path d="M13 16.5c.3 3.8 1.5 6.4 3.4 7.7 1.3.9 2.6.9 3.8-.1 1.8-1.4 2.8-3.8 3.1-7.6H13z" />
          <path d="M9.5 29.5l5.4-4.1 3.1 2.7 3.1-2.7 5.4 4.1H9.5z" />
        </svg>
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={`font-serif font-bold tracking-[0.2em] ${
            compact ? 'text-[22px]' : 'text-[26px]'
          } ${isLight ? 'text-white' : 'text-[#141213]'}`}
        >
          ALIE
        </span>
        <span
          className={`text-[10px] font-semibold tracking-[0.24em] mt-0.5 ${
            isLight ? 'text-[#F0CFD3]' : 'text-[#4B1E22]'
          }`}
        >
          EARN THE LOOK
        </span>
      </div>
    </div>
  )
}
