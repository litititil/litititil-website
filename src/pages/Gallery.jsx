import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import GalleryGrid from '../components/GalleryGrid'

export default function Gallery() {
  const headerRef = useRef(null)

  useEffect(() => {
    const existing = document.querySelector('script[src="https://w.behold.so/widget.js"]')
    if (existing) existing.remove()
    const s = document.createElement('script')
    s.type = 'module'
    s.src = 'https://w.behold.so/widget.js'
    document.head.appendChild(s)
    return () => s.remove()
  }, [])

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
          <a
            href="https://www.youtube.com/@LITITITIL"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-4 font-mono text-xs uppercase tracking-widest bg-white text-[#080808] px-10 py-5 hover:bg-[#5B8C5A] hover:text-white transition-colors duration-200"
          >
            Watch on YouTube →
          </a>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          INSTAGRAM FEED
      ══════════════════════════════════════════════════════════════ */}
      <section
        className="bg-[#080808] py-24"
        aria-label="Instagram feed"
        data-cursor-color="#ffffff"
      >
        <div className="px-6 md:px-12 max-w-7xl mx-auto mb-12">
          <h2 className="font-display text-[12vw] md:text-[8vw] leading-none text-white uppercase">
            Instagram
          </h2>
        </div>
        <div className="px-6 md:px-12">
          <div style={{ maxWidth: '75%', margin: '0 auto' }}>
            <behold-widget feed-id="5cAkwfBrDVtdYZ0ZmZht"></behold-widget>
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
