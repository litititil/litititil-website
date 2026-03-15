import { useEffect, useRef, useState, useCallback } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const FRAME_COUNT = 300

export default function VideoScrubber({ texts = [], onProgress }) {
  const containerRef = useRef(null)
  const canvasRef = useRef(null)
  const framesRef = useRef([])
  const currentFrameRef = useRef(-1)
  const textRefs = useRef([])
  const [loadProgress, setLoadProgress] = useState(0)
  const [ready, setReady] = useState(false)

  // Draw a frame to canvas with object-fit: cover behaviour
  const drawFrame = useCallback((index) => {
    const canvas = canvasRef.current
    const img = framesRef.current[index]
    if (!canvas || !img?.complete || !img.naturalWidth) return
    const ctx = canvas.getContext('2d')
    const cw = canvas.width
    const ch = canvas.height
    const isMobile = cw < 768
    const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight) * (isMobile ? 0.75 : 1)
    const sw = img.naturalWidth * scale
    const sh = img.naturalHeight * scale
    ctx.fillStyle = '#080808'
    ctx.fillRect(0, 0, cw, ch)
    ctx.drawImage(img, (cw - sw) / 2, (ch - sh) / 2, sw, sh)
  }, [])

  // Resize canvas to fill container, redraw current frame
  useEffect(() => {
    const resize = () => {
      const canvas = canvasRef.current
      const container = containerRef.current
      if (!canvas || !container) return
      canvas.width = container.offsetWidth
      canvas.height = container.offsetHeight
      drawFrame(Math.max(0, currentFrameRef.current))
    }
    resize()
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [drawFrame])

  // Preload all frames
  useEffect(() => {
    const images = new Array(FRAME_COUNT)
    let loaded = 0

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image()
      img.src = `https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/Frames/frame${String(i + 1).padStart(4, '0')}.jpg`
      const idx = i
      img.onload = img.onerror = () => {
        loaded++
        const progress = loaded / FRAME_COUNT
        setLoadProgress(progress)
        onProgress?.(progress)
        if (idx === 0) {
          currentFrameRef.current = 0
          drawFrame(0)
        }
        if (loaded === FRAME_COUNT) setReady(true)
      }
      images[i] = img
    }
    framesRef.current = images
  }, [drawFrame])

  // Wire up ScrollTrigger scrub once all frames are loaded
  useEffect(() => {
    if (!ready) return
    const container = containerRef.current
    if (!container) return

    drawFrame(0)

    const scrollLength = window.innerHeight * (window.innerWidth < 768 ? 3 : 4.5)
    const proxy = { frame: 0 }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: `+=${scrollLength}`,
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
          onUpdate(self) {
            const bar = document.getElementById('scrub-progress')
            if (bar) bar.style.width = `${self.progress * 100}%`
          },
        },
      })

      tl.to(proxy, {
        frame: FRAME_COUNT - 1,
        ease: 'none',
        duration: 1,
        onUpdate() {
          const f = Math.round(proxy.frame)
          if (f !== currentFrameRef.current) {
            currentFrameRef.current = f
            drawFrame(f)
          }
        },
      }, 0)

      // Optional text overlays
      const sliceSize = 1 / Math.max(texts.length, 1)
      texts.forEach((_, i) => {
        const el = textRefs.current[i]
        if (!el) return
        const start = i * sliceSize
        const fadeInEnd = start + sliceSize * 0.25
        const fadeOutStart = start + sliceSize * 0.75
        const end = (i + 1) * sliceSize
        tl.fromTo(el,
          { opacity: 0, y: 50 },
          { opacity: 1, y: 0, ease: 'power3.out', duration: fadeInEnd - start },
          start
        )
        tl.to(el,
          { opacity: 0, y: -50, ease: 'power3.in', duration: end - fadeOutStart },
          fadeOutStart
        )
      })
    }, container)

    return () => ctx.revert()
  }, [ready, texts, drawFrame])

  return (
    <section
      ref={containerRef}
      className="relative w-full overflow-hidden bg-[#080808]"
      style={{ height: '100vh' }}
      aria-label="Cinematic scroll sequence"
      data-cursor-color="#080808"
    >
      {/* Frame canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
      />

      {/* Loading overlay */}
      {!ready && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#080808] z-20">
          <div className="w-48 h-[1px] bg-white/10 mb-4 overflow-hidden">
            <div
              className="h-full bg-[#5B8C5A] transition-none"
              style={{ width: `${Math.round(loadProgress * 100)}%` }}
            />
          </div>
          <p className="font-mono text-[10px] text-white/30 uppercase tracking-widest">
            {Math.round(loadProgress * 100)}%
          </p>
        </div>
      )}

      {/* Vignette overlays */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, transparent 40%, rgba(8,8,8,0.7) 100%)' }}
      />
      <div className="absolute inset-0 bg-[#080808]/30 pointer-events-none" />

      <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#5B8C5A]" />

      <div className="absolute top-8 left-6 md:left-12 z-10">
        <p className="font-mono text-xs text-white/40 uppercase tracking-widest">
          Scroll to explore
        </p>
      </div>

      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/10">
        <div
          id="scrub-progress"
          className="h-full bg-[#5B8C5A] transition-none"
          style={{ width: '0%' }}
        />
      </div>

      {/* Text overlays */}
      {texts.map((text, i) => (
        <div
          key={i}
          ref={(el) => (textRefs.current[i] = el)}
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10"
          style={{ opacity: 0 }}
        >
          <div className="text-center px-6">
            {text.sub && (
              <p className="font-mono text-xs text-white/50 uppercase tracking-[0.3em] mb-4">
                {text.sub}
              </p>
            )}
            <h2 className="font-display text-[16vw] md:text-[12vw] leading-none text-white uppercase">
              {text.heading}
            </h2>
          </div>
        </div>
      ))}
    </section>
  )
}
