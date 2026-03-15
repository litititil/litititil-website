import { useEffect, useRef, useState, useCallback } from 'react'
import { gsap } from 'gsap'

const DURATION = 0.65
const EASE = 'power3.inOut'
const ACTIVE_W_DESKTOP = 0.60
const ACTIVE_W_MOBILE  = 0.78
const SIDE_W = 0.13

function calcPositions(currentIndex, total, vw) {
  const isMobile = vw < 768
  const activeW  = Math.round(vw * (isMobile ? ACTIVE_W_MOBILE : ACTIVE_W_DESKTOP))
  const sideW    = Math.round(vw * SIDE_W)
  const peekPct  = (sideW / activeW) * 100
  const hidePct  = (100 - peekPct).toFixed(2)
  const centerX  = Math.round((vw - activeW) / 2)

  return Array.from({ length: total }, (_, i) => {
    let offset = i - currentIndex
    if (offset >  total / 2) offset -= total
    if (offset < -total / 2) offset += total
    const abs = Math.abs(offset)
    const dir = offset >= 0 ? 1 : -1

    if (abs === 0) {
      return { i, width: activeW, x: centerX, clipPath: 'inset(0px 0% 0px 0%)', zIndex: 10, opacity: 1, display: 'block' }
    }
    if (abs === 1) {
      const x    = offset === -1 ? centerX - activeW : centerX + activeW
      const clip = offset === -1
        ? `inset(0px 0% 0px ${hidePct}%)`
        : `inset(0px ${hidePct}% 0px 0%)`
      return { i, width: activeW, x, clipPath: clip, zIndex: 5, opacity: 1, display: 'block' }
    }
    if (abs === 2) {
      return { i, width: activeW, x: centerX + dir * activeW * 2, clipPath: 'inset(0px 50% 0px 50%)', zIndex: 1, opacity: 0, display: 'block' }
    }
    return { i, width: activeW, x: centerX + dir * activeW * 3, clipPath: 'inset(0px 50% 0px 50%)', zIndex: 0, opacity: 0, display: 'none' }
  })
}

export default function CascadingSlider({ images, startIndex = 0, onClose }) {
  const [displayIndex, setDisplayIndex] = useState(startIndex)
  const indexRef     = useRef(startIndex)
  const animatingRef = useRef(false)
  const slideRefs    = useRef([])
  const touchStartX  = useRef(null)
  const n = images.length

  // Apply positions to all slides
  const applyPositions = useCallback((animate, idx) => {
    const current = idx ?? indexRef.current
    const positions = calcPositions(current, n, window.innerWidth)
    positions.forEach(({ i, display, width, ...props }) => {
      const el = slideRefs.current[i]
      if (!el) return
      gsap.set(el, { display, width })
      animate ? gsap.to(el, { ...props, duration: DURATION, ease: EASE })
               : gsap.set(el, props)
    })
  }, [n])

  // Init
  useEffect(() => { applyPositions(false) }, [applyPositions])

  // Resize
  useEffect(() => {
    const onResize = () => applyPositions(false)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [applyPositions])

  // Lock body scroll
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [])

  const navigate = useCallback((dir) => {
    if (animatingRef.current) return
    animatingRef.current = true
    const newIdx = ((indexRef.current + dir) % n + n) % n
    indexRef.current = newIdx
    setDisplayIndex(newIdx)
    applyPositions(true, newIdx)
    setTimeout(() => { animatingRef.current = false }, DURATION * 1000 + 50)
  }, [n, applyPositions])

  // Keyboard
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowLeft')  navigate(-1)
      if (e.key === 'ArrowRight') navigate(1)
      if (e.key === 'Escape')     onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [navigate, onClose])

  // Touch swipe
  const onTouchStart = (e) => { touchStartX.current = e.touches[0].clientX }
  const onTouchEnd   = (e) => {
    if (touchStartX.current === null) return
    const delta = touchStartX.current - e.changedTouches[0].clientX
    if (Math.abs(delta) > 50) navigate(delta > 0 ? 1 : -1)
    touchStartX.current = null
  }

  const handleSlideClick = (i) => {
    let offset = i - indexRef.current
    if (offset >  n / 2) offset -= n
    if (offset < -n / 2) offset += n
    if (offset === -1) navigate(-1)
    if (offset ===  1) navigate(1)
  }

  return (
    <div
      className="fixed inset-0 z-[99999] bg-[#080808] overflow-hidden"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Slides */}
      {images.map((src, i) => (
        <div
          key={i}
          ref={el => slideRefs.current[i] = el}
          className="absolute top-0 bottom-0 cursor-pointer"
          onClick={() => handleSlideClick(i)}
        >
          <img
            src={src}
            alt=""
            className="w-full h-full object-cover select-none"
            draggable={false}
          />
        </div>
      ))}

      {/* Top gradient */}
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#080808]/80 to-transparent pointer-events-none z-20" />
      {/* Bottom gradient */}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080808]/80 to-transparent pointer-events-none z-20" />

      {/* Close */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 z-30 font-mono text-xs uppercase tracking-widest text-white/40 hover:text-white transition-colors flex items-center gap-2"
      >
        Close <span className="text-base leading-none">×</span>
      </button>

      {/* Prev */}
      <button
        onClick={() => navigate(-1)}
        aria-label="Previous"
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 flex items-center justify-center border border-white/20 text-white/50 hover:border-white hover:text-white transition-colors duration-200 font-mono text-lg"
      >
        ←
      </button>

      {/* Next */}
      <button
        onClick={() => navigate(1)}
        aria-label="Next"
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 flex items-center justify-center border border-white/20 text-white/50 hover:border-white hover:text-white transition-colors duration-200 font-mono text-lg"
      >
        →
      </button>

      {/* Counter */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 font-mono text-[10px] text-white/30 uppercase tracking-widest">
        {displayIndex + 1} / {n}
      </div>
    </div>
  )
}
