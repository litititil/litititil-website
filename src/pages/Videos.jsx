import { useState, useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// ─── Video Data ────────────────────────────────────────────────────────────────
// To add more videos: drop the file into Videos/ then add an entry here.
// category must match one of the CATEGORIES list below.
const VIDEO_ITEMS = [
  {
    id: 1,
    src: '/Videos/B25_2538.MP4',
    _title:'Series I',
    category: 'Nature',
    tags: ['nature', 'landscape'],
  },
  {
    id: 2,
    src: '/Videos/B25_2539.MP4',
    _title:'Series II',
    category: 'Nature',
    tags: ['nature', 'landscape'],
  },
  {
    id: 3,
    src: '/Videos/B25_2540.MP4',
    _title:'Series III',
    category: 'Nature',
    tags: ['nature', 'landscape'],
  },
  {
    id: 4,
    src: '/Videos/B25_0914~2.mp4',
    _title:'Clip I',
    category: 'Macro',
    tags: ['macro', 'nature'],
  },
  {
    id: 5,
    src: '/Videos/B25_0916~2.mp4',
    _title:'Clip II',
    category: 'Macro',
    tags: ['macro', 'nature'],
  },
  {
    id: 6,
    src: '/Videos/B25_1250~2.mp4',
    _title:'Clip III',
    category: 'Macro',
    tags: ['macro', 'nature'],
  },
  {
    id: 7,
    src: '/Videos/B25_7273~2.mp4',
    _title:'Clip IV',
    category: 'Macro',
    tags: ['macro', 'nature'],
  },
  {
    id: 8,
    src: '/Videos/B25_7714~2.mp4',
    _title:'Clip V',
    category: 'Macro',
    tags: ['macro', 'nature'],
  },
  {
    id: 9,
    src: '/Videos/B25_7746~2.mp4',
    _title:'Clip VI',
    category: 'Macro',
    tags: ['macro', 'nature'],
  },
  {
    id: 10,
    src: '/Videos/5C0A5245~2.mp4',
    _title:'Study I',
    category: 'Abstract',
    tags: ['abstract', 'macro'],
  },
]

const CATEGORIES = ['All', 'Nature', 'Macro', 'Abstract']

// ─── Component ────────────────────────────────────────────────────────────────
export default function Videos() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [activeVideo, setActiveVideo] = useState(null)
  const headerRef = useRef(null)
  const gridRef = useRef(null)
  const firstReveal = useRef(true)

  const filtered = VIDEO_ITEMS.filter(
    (v) => activeFilter === 'All' || v.category === activeFilter
  )

  // Header entrance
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

      const cards = gridRef.current?.querySelectorAll('.video-card')
      if (cards) {
        gsap.from(cards, {
          y: 60,
          opacity: 0,
          stagger: 0.08,
          duration: 0.8,
          ease: 'power4.out',
          scrollTrigger: { trigger: gridRef.current, start: 'top 82%' },
        })
      }
    })
    return () => ctx.revert()
  }, [])

  // Re-animate on filter change
  useEffect(() => {
    if (firstReveal.current) { firstReveal.current = false; return }
    if (!gridRef.current) return
    const cards = gridRef.current.querySelectorAll('.video-card')
    gsap.fromTo(
      cards,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, stagger: 0.06, duration: 0.45, ease: 'power3.out' }
    )
  }, [activeFilter])

  // Lock body scroll and close on Escape when modal is open
  useEffect(() => {
    if (activeVideo) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    const onKey = (e) => { if (e.key === 'Escape') setActiveVideo(null) }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [activeVideo])

  return (
    <main className="bg-[#080808] min-h-screen">

      {/* ══════════════════════════════════════════════════════════════
          PAGE HEADER — Forest Green block
      ══════════════════════════════════════════════════════════════ */}
      <header
        className="bg-[#5B8C5A] pt-32 pb-20 px-6 md:px-12"
        data-cursor-color="#5B8C5A"
      >
        <div ref={headerRef} className="max-w-7xl mx-auto">
          <p className="font-mono text-[10px] text-[#080808]/50 uppercase tracking-[0.3em] mb-4">
            Work / Videos
          </p>
          <h1 className="font-display text-[16vw] md:text-[11vw] leading-none text-white uppercase">
            Videos
          </h1>
          <p className="font-mono text-xs text-white/70 mt-6 max-w-md leading-relaxed uppercase tracking-widest">
            Cinematic nature and macro footage. Click any clip to play.
          </p>
        </div>
      </header>

      {/* ══════════════════════════════════════════════════════════════
          FILTER BAR
      ══════════════════════════════════════════════════════════════ */}
      <div className="px-6 md:px-12 py-8 border-b border-white/10">
        <div
          className="max-w-7xl mx-auto flex flex-wrap gap-2"
          role="group"
          aria-label="Filter by category"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              aria-pressed={activeFilter === cat}
              className={[
                'font-mono text-xs uppercase tracking-widest px-4 py-2 transition-colors duration-200',
                activeFilter === cat
                  ? 'bg-[#5B8C5A] text-white'
                  : 'border border-white/20 text-white/50 hover:border-[#5B8C5A] hover:text-white',
              ].join(' ')}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════
          VIDEO GRID
      ══════════════════════════════════════════════════════════════ */}
      <section className="px-6 md:px-12 py-12" aria-label="Video gallery">
        <div
          ref={gridRef}
          className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {filtered.map((video) => (
            <button
              key={video.id}
              className="video-card relative overflow-hidden bg-[#111111] group text-left"
              onClick={() => setActiveVideo(video)}
              aria-label={`Play ${video.category} clip`}
            >
              {/* Thumbnail */}
              <div className="relative overflow-hidden" style={{ aspectRatio: '16 / 9' }}>
                <video
                  src={video.src}
                  preload="metadata"
                  muted
                  playsInline
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Play button overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-[#080808]/30 group-hover:bg-[#080808]/10 transition-colors duration-300">
                  <div className="w-14 h-14 rounded-full border border-white/60 flex items-center justify-center group-hover:border-[#5B8C5A] group-hover:bg-[#5B8C5A] transition-all duration-300">
                    <span className="text-white text-lg ml-1">▶</span>
                  </div>
                </div>

                {/* Hover label — slides up */}
                <div className="absolute bottom-0 left-0 right-0 bg-[#080808] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out p-4">
                  <div className="w-4 h-[2px] bg-[#5B8C5A] mb-2" />
                  <p className="font-mono text-[10px] text-[#5B8C5A] uppercase tracking-widest">
                    {video.category}
                  </p>
                </div>
              </div>

              {/* Card label */}
              <div className="p-4">
                <p className="font-mono text-[10px] text-white/30 uppercase tracking-widest">
                  {video.category}
                </p>
              </div>
            </button>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="font-mono text-xs text-white/30 uppercase tracking-widest text-center py-24">
            No videos in this category.
          </p>
        )}

        {/* Count */}
        {filtered.length > 0 && (
          <p className="font-mono text-[10px] text-white/20 uppercase tracking-widest text-center mt-12">
            {filtered.length} {filtered.length === 1 ? 'clip' : 'clips'}
          </p>
        )}
      </section>

      {/* ══════════════════════════════════════════════════════════════
          VIDEO MODAL
      ══════════════════════════════════════════════════════════════ */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-[9000] bg-[#080808]/95 flex items-center justify-center p-6 md:p-16"
          onClick={() => setActiveVideo(null)}
          aria-modal="true"
          role="dialog"
          aria-label="Video player"
        >
          <div
            className="relative w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              onClick={() => setActiveVideo(null)}
              className="absolute -top-10 right-0 font-mono text-xs text-white/40 uppercase tracking-widest hover:text-white transition-colors duration-200"
            >
              [ Close ] ×
            </button>

            <video
              key={activeVideo.src}
              src={activeVideo.src}
              controls
              autoPlay
              playsInline
              className="w-full block"
            />

            <div className="mt-5">
              <p className="font-mono text-[10px] text-[#5B8C5A] uppercase tracking-widest">
                {activeVideo.category}
              </p>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
