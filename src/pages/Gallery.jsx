import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import GalleryGrid from '../components/GalleryGrid'

// ─── Add new YouTube video IDs here ───────────────────────────────────────────
// Copy the ID from the end of any YouTube URL:
//   youtube.com/watch?v=XXXXX  →  XXXXX
//   youtube.com/shorts/XXXXX   →  XXXXX
const YOUTUBE_IDS = [
  'RrJF_mcO5Ho',
]
// ──────────────────────────────────────────────────────────────────────────────

function randomId() {
  return YOUTUBE_IDS[Math.floor(Math.random() * YOUTUBE_IDS.length)]
}

export default function Gallery() {
  const headerRef = useRef(null)
  const [videoId] = useState(randomId)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headerRef.current?.children, {
        y: 60,
        opacity: 0,
        stagger: 0.12,
        duration: 1,
        ease: 'power4.out',
        delay: 0.1,
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <main className="bg-[#080808] min-h-screen">

      {/* ══════════════════════════════════════════════════════════════
          PAGE HEADER
      ══════════════════════════════════════════════════════════════ */}
      <header
        className="bg-[#CFD186] pt-32 pb-20 px-6 md:px-12"
        data-cursor-color="#CFD186"
      >
        <div ref={headerRef} className="max-w-7xl mx-auto">
          <p className="font-mono text-[10px] text-[#080808]/50 uppercase tracking-[0.3em] mb-4">
            Work / Gallery
          </p>
          <h1 className="font-display text-[16vw] md:text-[11vw] leading-none text-[#080808] uppercase">
            Gallery
          </h1>
        </div>
      </header>

      {/* ══════════════════════════════════════════════════════════════
          PHOTOS HEADING
      ══════════════════════════════════════════════════════════════ */}
      <div className="border-t border-white/10 px-6 md:px-12 pt-20 pb-10">
        <div className="max-w-7xl mx-auto">
          <p className="font-mono text-[10px] text-[#5B8C5A] uppercase tracking-widest mb-3">
            Work / Photo
          </p>
          <h2 className="font-display text-[12vw] md:text-[8vw] leading-none text-white uppercase">
            Photos
          </h2>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════
          PHOTO GRID
      ══════════════════════════════════════════════════════════════ */}
      <section aria-label="Photo gallery">
        <GalleryGrid />
      </section>

      {/* ══════════════════════════════════════════════════════════════
          VIDEO SECTION
      ══════════════════════════════════════════════════════════════ */}
      <section
        className="border-t border-white/10 px-6 md:px-12 pt-20 pb-24"
        aria-label="Video"
        data-cursor-color="#ffffff"
      >
        <div className="max-w-7xl mx-auto">
          <p className="font-mono text-[10px] text-[#5B8C5A] uppercase tracking-widest mb-3">
            Work / Video
          </p>
          <h2 className="font-display text-[12vw] md:text-[8vw] leading-none text-white uppercase mb-12">
            Video
          </h2>
          <div className="max-w-3xl">
            <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
              <iframe
                className="absolute inset-0 w-full h-full"
                src={`https://www.youtube.com/embed/${videoId}`}
                title="LITITITIL video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          BOTTOM CTA
      ══════════════════════════════════════════════════════════════ */}
      <section
        className="bg-[#5B8C5A] px-6 md:px-12 py-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
        data-cursor-color="#5B8C5A"
      >
        <div>
          <p className="font-mono text-[10px] text-white/50 uppercase tracking-widest mb-3">
            Own the Work
          </p>
          <h2 className="font-display text-5xl md:text-7xl text-white uppercase leading-none">
            Buy a Print
          </h2>
        </div>
        <a
          href="/shop"
          className="font-mono text-xs uppercase tracking-widest bg-white text-[#5B8C5A] px-10 py-5 hover:bg-[#080808] hover:text-white transition-colors duration-200 flex-shrink-0"
        >
          Visit Shop →
        </a>
      </section>

    </main>
  )
}
