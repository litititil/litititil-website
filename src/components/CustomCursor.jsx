import { useEffect, useRef } from 'react'

/**
 * CustomCursor — modern dot + trailing ring style.
 *
 * - Small filled dot: snaps exactly to the pointer
 * - Larger hollow ring: follows with a smooth lag
 * - Both adopt the current section's data-cursor-color
 * - Ring expands on hover over interactive elements
 */
export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    let mouseX = -200
    let mouseY = -200
    // Dot follows tightly; ring lags behind
    let dotX = -200, dotY = -200
    let ringX = -200, ringY = -200
    let raf
    let isHovering = false

    // Maps each section background color to a contrasting cursor color
    const CONTRAST = {
      '#5b8c5a': '#ffffff',
      '#cfd186': '#080808',
      '#e75909': '#ffffff',
      '#52414c': '#ffffff',
      '#080808': '#ffffff',
    }

    const onMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY

      // Detect section color under the pointer
      dot.style.visibility = 'hidden'
      ring.style.visibility = 'hidden'
      const el = document.elementFromPoint(mouseX, mouseY)
      dot.style.visibility = 'visible'
      ring.style.visibility = 'visible'

      if (el) {
        const section = el.closest('[data-cursor-color]')
        const raw = section ? section.dataset.cursorColor.toLowerCase() : '#ffffff'
        const color = CONTRAST[raw] ?? '#ffffff'
        dot.style.backgroundColor = color
        ring.style.borderColor = color
      }
    }

    const animate = () => {
      // Dot: very tight follow
      dotX += (mouseX - dotX) * 0.25
      dotY += (mouseY - dotY) * 0.25

      // Ring: looser, lagging follow
      ringX += (mouseX - ringX) * 0.1
      ringY += (mouseY - ringY) * 0.1

      dot.style.left = dotX - 4 + 'px'
      dot.style.top = dotY - 4 + 'px'

      ring.style.left = ringX - 20 + 'px'
      ring.style.top = ringY - 20 + 'px'

      raf = requestAnimationFrame(animate)
    }

    const onEnter = () => {
      isHovering = true
      dot.style.transform = 'scale(0)'
      dot.style.opacity = '0'
      ring.style.transform = 'scale(1.7)'
      ring.style.opacity = '0.5'
    }

    const onLeave = () => {
      isHovering = false
      dot.style.transform = 'scale(1)'
      dot.style.opacity = '1'
      ring.style.transform = 'scale(1)'
      ring.style.opacity = '1'
    }

    const bindInteractive = () => {
      document
        .querySelectorAll('a, button, [role="button"], input, textarea, label, select')
        .forEach((el) => {
          el.addEventListener('mouseenter', onEnter)
          el.addEventListener('mouseleave', onLeave)
        })
    }

    bindInteractive()
    const rebindTimer = setTimeout(bindInteractive, 1200)

    window.addEventListener('mousemove', onMove, { passive: true })
    raf = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
      clearTimeout(rebindTimer)
      document
        .querySelectorAll('a, button, [role="button"], input, textarea, label, select')
        .forEach((el) => {
          el.removeEventListener('mouseenter', onEnter)
          el.removeEventListener('mouseleave', onLeave)
        })
    }
  }, [])

  return (
    <>
      {/* Small dot — precise position */}
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 8,
          height: 8,
          borderRadius: '50%',
          backgroundColor: '#ffffff',
          zIndex: 99999,
          pointerEvents: 'none',
          transition: 'background-color 0.2s ease, transform 0.2s ease, opacity 0.2s ease',
          willChange: 'left, top',
        }}
      />

      {/* Ring — lagging, expands on hover */}
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 40,
          height: 40,
          borderRadius: '50%',
          border: '1.5px solid #ffffff',
          backgroundColor: 'transparent',
          zIndex: 99998,
          pointerEvents: 'none',
          transition: 'border-color 0.2s ease, transform 0.35s ease, opacity 0.35s ease',
          willChange: 'left, top',
        }}
      />
    </>
  )
}
