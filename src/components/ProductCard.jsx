import { useState } from 'react'

const ACCENT_COLORS = ['#5B8C5A', '#CFD186', '#E75909', '#52414C']

/**
 * ProductCard
 *
 * Props:
 *   title       — product name
 *   category    — e.g. "Photography" or "Merch"
 *   description — short blurb
 *   sizes       — string[]
 *   price       — e.g. "$45"
 *   image       — URL or path
 *   printfulUrl — link to Printful product page
 *   accentIndex — optional fixed color index (0-3), otherwise random per instance
 */
export default function ProductCard({
  title,
  category,
  description,
  sizes = [],
  price,
  image,
  printfulUrl = 'https://www.printful.com',
  accentIndex,
}) {
  const [hovered, setHovered] = useState(false)

  // Pick a stable accent color per card. Using useState with initializer
  // ensures the random choice is made once and never re-randomizes.
  const [accent] = useState(
    () =>
      ACCENT_COLORS[
        accentIndex !== undefined
          ? accentIndex % ACCENT_COLORS.length
          : Math.floor(Math.random() * ACCENT_COLORS.length)
      ]
  )

  const isLightAccent = accent === '#CFD186'
  const overlayTextColor = isLightAccent ? '#080808' : '#ffffff'

  return (
    <article
      className="relative overflow-hidden bg-[#111111] flex flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Top color-block accent strip */}
      <div className="h-1 flex-shrink-0" style={{ backgroundColor: accent }} />

      {/* Image area */}
      <div className="relative overflow-hidden" style={{ aspectRatio: '4 / 3' }}>
        <img
          src={image}
          alt={title}
          loading="lazy"
          className={[
            'w-full h-full object-cover transition-transform duration-700',
            hovered ? 'scale-110' : 'scale-100',
          ].join(' ')}
        />

        {/* Hover overlay — slides up to reveal title + price */}
        <div
          className="absolute inset-0 flex flex-col justify-end p-6 transition-all duration-500"
          style={{
            backgroundColor: accent + 'E6',
            transform: hovered ? 'translateY(0)' : 'translateY(100%)',
          }}
        >
          <p
            className="font-mono text-xs uppercase tracking-widest mb-1"
            style={{ color: overlayTextColor + 'aa' }}
          >
            {category}
          </p>
          <h3
            className="font-display text-3xl uppercase leading-tight"
            style={{ color: overlayTextColor }}
          >
            {title}
          </h3>
          <p
            className="font-mono text-xl mt-2"
            style={{ color: overlayTextColor }}
          >
            {price}
          </p>
        </div>
      </div>

      {/* Card body */}
      <div className="flex flex-col flex-1 p-6">
        <p className="font-mono text-[10px] text-white/30 uppercase tracking-widest mb-1">
          {category}
        </p>
        <h3 className="font-display text-2xl text-white uppercase mb-3">{title}</h3>
        <p className="font-mono text-xs text-white/50 leading-relaxed mb-4 flex-1">
          {description}
        </p>

        {/* Available sizes */}
        {sizes.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {sizes.map((size) => (
              <span
                key={size}
                className="font-mono text-[10px] border border-white/15 text-white/30 px-2 py-1 uppercase"
              >
                {size}
              </span>
            ))}
          </div>
        )}

        {/* Footer row */}
        <div className="flex items-center justify-between">
          <span className="font-mono text-base text-white">{price}</span>
          <a
            href={printfulUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[11px] uppercase tracking-widest px-5 py-3 transition-colors duration-200"
            style={{ backgroundColor: accent, color: overlayTextColor }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#ffffff'
              e.currentTarget.style.color = '#080808'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = accent
              e.currentTarget.style.color = overlayTextColor
            }}
          >
            Buy Now →
          </a>
        </div>
      </div>
    </article>
  )
}
