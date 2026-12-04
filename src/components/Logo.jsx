import React from 'react'

export default function Logo({
  showTagline = true,
  className = ''
}) {
  return (
    <div className={`flex items-center gap-3.5 select-none ${className}`}>
      <div className="w-10 h-10 rounded-card bg-ink text-paper flex items-center justify-center shrink-0">
        <svg
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6"
          aria-hidden="true"
        >
          <path
            d="M16 4.5L5.5 27.5H9L16 12L23 27.5H26.5L16 4.5Z"
            fill="currentColor"
          />
          <line
            x1="8"
            y1="20"
            x2="24"
            y2="20"
            stroke="var(--color-guide)"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <circle
            cx="16"
            cy="16"
            r="1.25"
            fill="var(--color-guide)"
          />
        </svg>
      </div>

      <div className="flex flex-col">
        <span className="font-display text-2xl tracking-[0.04em] font-semibold text-ink uppercase leading-none">
          AEVORA
        </span>
        {showTagline && (
          <span className="text-xs text-muted font-medium mt-1 leading-none">
            Pune fine properties
          </span>
        )}
      </div>
    </div>
  )
}
