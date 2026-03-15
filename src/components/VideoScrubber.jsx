import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function VideoScrubber({ src, texts = [], poster }) {
  const containerRef = useRef(null)
  const videoRef = useRef(null)
  const textRefs = useRef([])

  useEffect(() => {
    const video = videoRef.current
    const container = containerRef.current
    if (!video || !container) return

    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0
    let ctx
    let touchCleanup

    const initScrubber = () => {
      const duration = video.duration
      if (!duration) return

      if (isTouchDevice) {
        // ── Mobile: drag finger up/down on the section to scrub ──────────
        // Finger at top of section = start of video
        // Finger at bottom of section = end of video
        const progressBar = document.getElementById('scrub-progress')

        const onTouchMove = (e) => {
          const rect = container.getBoundingClientRect()
          const relativeY = e.touches[0].clientY - rect.top
          const progress = Math.max(0, Math.min(1, relativeY / rect.height))
          video.currentTime = progress * duration
          if (progressBar) progressBar.style.width = `${progress * 100}%`
        }

        container.addEventListener('touchmove', onTouchMove, { passive: true })
        touchCleanup = () => container.removeEventListener('touchmove', onTouchMove)

      } else {
        // ── Desktop: GSAP scroll scrub ────────────────────────────────────
        const scrollLength = window.innerHeight * 4.5

        ctx = gsap.context(() => {
          const proxy = { time: 0 }

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: container,
              start: 'top top',
              end: `+=${scrollLength}`,
              pin: true,
              scrub: 0.8,
              anticipatePin: 1,
            },
          })

          tl.to(proxy, {
            time: duration,
            ease: 'none',
            duration: 1,
            onUpdate() {
              video.currentTime = proxy.time
            },
          }, 0)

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
      }
    }

    video.addEventListener('loadedmetadata', initScrubber)
    if (video.readyState >= 1) initScrubber()

    return () => {
      video.removeEventListener('loadedmetadata', initScrubber)
      if (touchCleanup) touchCleanup()
      if (ctx) ctx.revert()
    }
  }, [texts, src])

  return (
    <section
      ref={containerRef}
      className="relative w-full overflow-hidden bg-[#080808]"
      style={{ height: '100vh' }}
      aria-label="Cinematic scroll sequence"
      data-cursor-color="#080808"
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover"
        aria-hidden="true"
      />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 40%, rgba(8,8,8,0.7) 100%)',
        }}
      />
      <div className="absolute inset-0 bg-[#080808]/30 pointer-events-none" />

      <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#5B8C5A]" />

      {/* Hint — different text on mobile vs desktop */}
      <div className="absolute top-8 left-6 md:left-12 z-10">
        <p className="font-mono text-xs text-white/40 uppercase tracking-widest md:hidden">
          Drag to explore ↕
        </p>
        <p className="font-mono text-xs text-white/40 uppercase tracking-widest hidden md:block">
          Scroll to explore
        </p>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/10">
        <div
          id="scrub-progress"
          className="h-full bg-[#5B8C5A] transition-none"
          style={{ width: '0%' }}
        />
      </div>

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
