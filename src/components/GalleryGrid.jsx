import { useState, useEffect, useRef, useCallback } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import FsLightbox from 'fslightbox-react'

// ─── Gallery Data ─────────────────────────────────────────────────────────────
// To add photos: drop files into Images/, add an entry here.
// category must match one of the CATEGORIES list exactly.
const GALLERY_IMAGES = [
  { id:  1, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_2508.jpg',                  category: 'Landscape', tags: ['landscape', 'nature'] },
  { id:  2, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_2517.jpg',                  category: 'Flora',     tags: ['flora', 'macro'] },
  { id:  3, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_2827.jpg',                  category: 'Landscape', tags: ['landscape', 'nature'] },
  { id:  4, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/bark1.jpg',                     category: 'Abstract',  tags: ['abstract', 'texture'] },
  { id:  5, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/blazingstar1.jpg',              category: 'Flora',     tags: ['flora', 'wildflower'] },
  { id:  6, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/blazingstart2.jpg',             category: 'Flora',     tags: ['flora', 'wildflower'] },
  { id:  7, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/candystripe1.jpg',              category: 'Flora',     tags: ['flora', 'flower'] },
  { id:  8, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/juniper1_1.jpg',                category: 'Flora',     tags: ['flora', 'plant'] },
  { id:  9, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/cellarmama.jpg',                category: 'Fauna',     tags: ['fauna', 'spider'] },
  { id: 10, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/grub.jpg',                      category: 'Fauna',     tags: ['fauna', 'insect'] },
  { id: 11, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/monarchcat2.jpg',               category: 'Fauna',     tags: ['fauna', 'caterpillar'] },
  { id: 12, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/mouse eye 1_1.jpg',             category: 'Fauna',     tags: ['fauna', 'mammal'] },
  { id: 13, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/robbersnack~2.jpg',             category: 'Fauna',     tags: ['fauna', 'insect'] },
  { id: 14, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/5C0A9866-Enhanced-NR_1~2.jpg',  category: 'Abstract',  tags: ['abstract'] },
  { id: 15, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_0722.jpg',                  category: 'Landscape', tags: ['landscape'] },
  { id: 16, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_1689.jpg',                  category: 'Flora',     tags: ['flora'] },
  { id: 17, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_2215.jpg',                  category: 'Flora',     tags: ['flora'] },
  { id: 18, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_6129.jpg',                  category: 'Fauna',     tags: ['fauna'] },
  { id: 19, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_6234.jpg',                  category: 'Fauna',     tags: ['fauna'] },
  { id: 20, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_6458.jpg',                  category: 'Fauna',     tags: ['fauna'] },
  { id: 21, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_6560_1.jpg',                category: 'Fauna',     tags: ['fauna'] },
  { id: 22, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_6670.jpg',                  category: 'Fauna',     tags: ['fauna'] },
  { id: 23, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_6735.jpg',                  category: 'Fauna',     tags: ['fauna'] },
  { id: 24, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_6913.jpg',                  category: 'Fauna',     tags: ['fauna'] },
  { id: 25, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_6919.jpg',                  category: 'Fauna',     tags: ['fauna'] },
  { id: 26, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_6947.jpg',                  category: 'Fauna',     tags: ['fauna'] },
  { id: 27, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_6956.jpg',                  category: 'Fauna',     tags: ['fauna'] },
  { id: 28, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_7017.jpg',                  category: 'Flora',     tags: ['flora'] },
  { id: 29, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_7153.jpg',                  category: 'Flora',     tags: ['flora'] },
  { id: 30, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_7176.jpg',                  category: 'Flora',     tags: ['flora'] },
  { id: 31, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_7304.jpg',                  category: 'Landscape', tags: ['landscape'] },
  { id: 32, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_7334.jpg',                  category: 'Landscape', tags: ['landscape'] },
  { id: 33, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_7881 (1).jpg',              category: 'Landscape', tags: ['landscape'] },
  { id: 34, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_7896 (1).jpg',              category: 'Landscape', tags: ['landscape'] },
  { id: 35, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_7991 (1).jpg',              category: 'Abstract',  tags: ['abstract'] },
  { id: 36, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_7998.jpg',                  category: 'Abstract',  tags: ['abstract'] },
  { id: 37, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_8090.jpg',                  category: 'Abstract',  tags: ['abstract'] },
  { id: 38, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_8109.jpg',                  category: 'Abstract',  tags: ['abstract'] },
  { id: 39, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_8204.jpg',                  category: 'Abstract',  tags: ['abstract'] },
  { id: 40, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_8505.jpg',                  category: 'Landscape', tags: ['landscape'] },
  { id: 41, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_8601.jpg',                  category: 'Landscape', tags: ['landscape'] },
  { id: 42, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_8612.jpg',                  category: 'Landscape', tags: ['landscape'] },
  { id: 43, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_8649.jpg',                  category: 'Landscape', tags: ['landscape'] },
  { id: 44, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_8687.jpg',                  category: 'Landscape', tags: ['landscape'] },
  { id: 45, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_8736.jpg',                  category: 'Abstract',  tags: ['abstract'] },
  { id: 46, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_8736(1).jpg',               category: 'Abstract',  tags: ['abstract'] },
  { id: 47, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_8869.jpg',                  category: 'Landscape', tags: ['landscape'] },
  { id: 48, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_8910.jpg',                  category: 'Landscape', tags: ['landscape'] },
  { id: 49, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_9198 (1).jpg',              category: 'Fauna',     tags: ['fauna'] },
  { id: 50, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_9562.jpg',                  category: 'Fauna',     tags: ['fauna'] },
  { id: 51, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_9578.jpg',                  category: 'Fauna',     tags: ['fauna'] },
  { id: 52, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_9597.jpg',                  category: 'Fauna',     tags: ['fauna'] },
  { id: 53, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_9661.jpg',                  category: 'Fauna',     tags: ['fauna'] },
  { id: 54, src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_9726 (1).jpg',              category: 'Fauna',     tags: ['fauna'] },
]

const CATEGORIES = ['All', 'Landscape', 'Flora', 'Fauna', 'Abstract']

// ─── Component ────────────────────────────────────────────────────────────────
export default function GalleryGrid() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [lightbox, setLightbox] = useState({ toggler: false, slide: 1 })
  const gridRef = useRef(null)
  const firstReveal = useRef(true)

  const filtered = GALLERY_IMAGES.filter((img) => {
    const matchesCat = activeFilter === 'All' || img.category === activeFilter
    const q = search.toLowerCase().trim()
    const matchesSearch =
      !q ||
      img.category.toLowerCase().includes(q) ||
      img.tags.some((t) => t.includes(q))
    return matchesCat && matchesSearch
  })

  const openLightbox = useCallback(
    (filteredIndex) => {
      setLightbox((prev) => ({ toggler: !prev.toggler, slide: filteredIndex + 1 }))
    },
    []
  )

  // Initial scroll-triggered stagger reveal
  useEffect(() => {
    if (!gridRef.current) return
    const ctx = gsap.context(() => {
      const items = gridRef.current.querySelectorAll('.gallery-item')
      gsap.from(items, {
        opacity: 0,
        y: 70,
        stagger: 0.07,
        duration: 0.9,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 82%',
        },
      })
    }, gridRef)
    return () => ctx.revert()
  }, [])

  // Re-animate on filter/search change
  useEffect(() => {
    if (firstReveal.current) {
      firstReveal.current = false
      return
    }
    if (!gridRef.current) return
    const items = gridRef.current.querySelectorAll('.gallery-item')
    gsap.fromTo(
      items,
      { opacity: 0, y: 30, scale: 0.97 },
      { opacity: 1, y: 0, scale: 1, stagger: 0.05, duration: 0.5, ease: 'power3.out' }
    )
  }, [activeFilter, search])

  return (
    <div>
      {/* ── Controls ── */}
      <div className="px-6 md:px-12 py-8 flex flex-col md:flex-row gap-6 items-start md:items-center justify-between border-b border-white/10">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={[
                'font-mono text-xs uppercase tracking-widest px-4 py-2 transition-colors duration-200',
                activeFilter === cat
                  ? 'bg-[#5B8C5A] text-white'
                  : 'border border-white/20 text-white/50 hover:border-[#5B8C5A] hover:text-white',
              ].join(' ')}
              aria-pressed={activeFilter === cat}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-64">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search images…"
            aria-label="Search gallery"
            className="w-full bg-transparent border-b border-white/20 font-mono text-xs text-white placeholder-white/30 py-2 pr-8 focus:outline-none focus:border-[#5B8C5A] transition-colors uppercase tracking-widest"
          />
          <span className="absolute right-0 top-1/2 -translate-y-1/2 font-mono text-xs text-white/20" aria-hidden="true">
            ⌕
          </span>
        </div>
      </div>

      {/* ── Empty state ── */}
      {filtered.length === 0 && (
        <div className="px-6 md:px-12 py-24 text-center">
          <p className="font-mono text-xs text-white/30 uppercase tracking-widest">
            No images match that search.
          </p>
        </div>
      )}

      {/* ── Masonry grid ── */}
      <div
        ref={gridRef}
        className="columns-1 sm:columns-2 lg:columns-3 gap-3 p-3 md:p-6"
      >
        {filtered.map((img, i) => (
          <div
            key={img.id}
            className="gallery-item masonry-item mb-3 relative group overflow-hidden"
          >
            <button
              onClick={() => openLightbox(i)}
              className="block w-full text-left"
              aria-label={`Open ${img.category} photo in lightbox`}
            >
              <img
                src={img.src}
                alt={img.category}
                loading={i < 6 ? 'eager' : 'lazy'}
                decoding="async"
                className="w-full block transition-transform duration-700 group-hover:scale-105"
              />

            </button>
          </div>
        ))}
      </div>

      {/* ── Result count ── */}
      {filtered.length > 0 && (
        <p className="font-mono text-[10px] text-white/20 uppercase tracking-widest text-center py-8">
          {filtered.length} {filtered.length === 1 ? 'image' : 'images'}
        </p>
      )}

      {/* ── Lightbox ── */}
      <FsLightbox
        toggler={lightbox.toggler}
        sources={filtered.map((img) => img.src)}
        slide={lightbox.slide}
        type="image"
      />
    </div>
  )
}
