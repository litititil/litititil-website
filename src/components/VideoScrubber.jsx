import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * VideoScrubber
 *
 * Pins this section to the viewport and scrubs the provided <video>
 * frame-by-frame based on scroll position, using GSAP ScrollTrigger.
 * Text overlays fade in/out at keyframe moments during the scrub.
 *
 * Props:
 *   src    — path/URL to the video file (MP4 recommended, short keyframe interval)
 *   texts  — array of { heading, sub } objects, one per "chapter" of the scrub
 *   poster — optional poster image shown before video loads
 */
export default function VideoScrubber({ src, texts = [], poster }) {
  const containerRef = useRef(null)
  const videoRef = useRef(null)
  const textRefs = useRef([])

  useEffect(() => {
    const video = videoRef.current
    const container = containerRef.current
    if (!video || !container) return

    let ctx

    const initScrubber = () => {
      const duration = video.duration
      if (!duration) return

      const scrollLength = window.innerHeight * 4.5

      ctx = gsap.context(() => {
        // Proxy object that GSAP scrubs; we then apply it to video.currentTime
        const proxy = { time: 0 }

        // Main timeline: maps scroll progress → video time + text fades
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

        // Video scrub across full timeline
        tl.to(
          proxy,
          {
            time: duration,
            ease: 'none',
            duration: 1,
            onUpdate() {
              video.currentTime = proxy.time
            },
          },
          0
        )

        // Text overlays: each text fades in then fades out within its slice
        const sliceSize = 1 / Math.max(texts.length, 1)
        texts.forEach((_, i) => {
          const el = textRefs.current[i]
          if (!el) return
          const start = i * sliceSize
          const fadeInEnd = start + sliceSize * 0.25
          const fadeOutStart = start + sliceSize * 0.75
          const end = (i + 1) * sliceSize

          // Fade in
          tl.fromTo(
            el,
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, ease: 'power3.out', duration: fadeInEnd - start },
            start
          )
          // Fade out
          tl.to(
            el,
            { opacity: 0, y: -50, ease: 'power3.in', duration: end - fadeOutStart },
            fadeOutStart
          )
        })
      }, container)
    }

    video.addEventListener('loadedmetadata', initScrubber)

    // If metadata already loaded (e.g. cached video), fire immediately
    if (video.readyState >= 1) initScrubber()

    return () => {
      video.removeEventListener('loadedmetadata', initScrubber)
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
      {/* Background video — controlled via currentTime, not play/pause */}
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-contain scale-[2] md:scale-100 md:object-cover"
        aria-hidden="true"
      />

      {/* Dark vignette overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 40%, rgba(8,8,8,0.7) 100%)',
        }}
      />
      <div className="absolute inset-0 bg-[#080808]/30 pointer-events-none" />

      {/* Cobalt top border strip */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#5B8C5A]" />

      {/* Chapter label */}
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

      {/* Overlay text layers — one per chapter */}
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
