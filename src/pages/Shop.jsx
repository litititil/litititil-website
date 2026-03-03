import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ProductCard from '../components/ProductCard'

// ─── Gallery image pool — randomly assigned to placeholder products ────────────
const GALLERY_POOL = [
  'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_2508.jpg',
  'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_2517.jpg',
  'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_2827.jpg',
  'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/bark1.jpg',
  'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/blazingstar1.jpg',
  'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/blazingstart2.jpg',
  'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/candystripe1.jpg',
  'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/juniper1_1.jpg',
  'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/cellarmama.jpg',
  'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/monarchcat2.jpg',
  'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/mouse eye 1_1.jpg',
  'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/robbersnack~2.jpg',
  'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_0722.jpg',
  'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_6913.jpg',
  'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_7017.jpg',
  'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_7304.jpg',
  'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_7881 (1).jpg',
  'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_7991 (1).jpg',
  'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_8090.jpg',
  'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_8505.jpg',
  'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_8601.jpg',
  'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_8869.jpg',
  'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_9562.jpg',
  'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_9726 (1).jpg',
]

const [img2, img3, img4, img5, img6] = [...GALLERY_POOL].sort(() => Math.random() - 0.5)

// ─── Product Catalogue ────────────────────────────────────────────────────────
// Store: https://litititil.printful.me/
//
// Products marked [LIVE] have a real Printful URL.
// Products marked [PLACEHOLDER] link to the store homepage — add the specific
// product URL once you've published them on Printful.
//
// For each placeholder card:
//   1. Publish the product at https://litititil.printful.me/
//   2. Copy the product page URL
//   3. Replace the printfulUrl value below
//   4. Update image, price, sizes, and description to match
const PRODUCTS = [
  // ── [LIVE] ─────────────────────────────────────────────────────────────────
  {
    id: 1,
    title: 'LITITITIL Logo T-Shirt',
    category: 'Apparel',
    description:
      'The LITITITIL logo tee. Premium quality, unisex fit. Wear the work.',
    // TODO: Replace sizes once confirmed on your Printful product page
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL'],
    // TODO: Replace with actual price from your Printful store
    price: 'See store',
    // TODO: Replace with your Printful product mockup image URL
    image: 'https://cdn.printful.me/t/quick-stores/variants/w339/1358454769a455cdabf09__825',
    printfulUrl: 'https://litititil.printful.me/product/litititil-logo-t-shirt',
    accentIndex: 3,
  },

  // ── [PLACEHOLDER] — add real Printful URLs when published ─────────────────
  {
    id: 2,
    title: 'Fine Art Print',
    category: 'Photography',
    description:
      'Museum-quality giclée prints on heavyweight archival matte paper (310 gsm). Crisp detail, fade-resistant inks. Signed and numbered limited editions available.',
    sizes: ['8×10"', '12×16"', '18×24"', '24×36"'],
    price: 'Coming soon',
    image: img2,
    printfulUrl: 'https://litititil.printful.me/',
    accentIndex: 0,
  },
  {
    id: 3,
    title: 'Canvas Print',
    category: 'Photography',
    description:
      'Gallery-wrapped canvas stretched over solid pine bars. 1.5" deep sides with mirrored edges, ready to hang. Rich, vibrant color reproduction.',
    sizes: ['12×12"', '16×20"', '24×24"', '30×40"'],
    price: 'Coming soon',
    image: img3,
    printfulUrl: 'https://litititil.printful.me/',
    accentIndex: 1,
  },
  {
    id: 4,
    title: 'Tote Bag',
    category: 'Merch',
    description:
      'Heavyweight 100% cotton canvas tote (12 oz). Original photography printed with vibrant dye-sublimation. Reinforced strap handles. Ethically sourced.',
    sizes: ['One size — 15"×16"'],
    price: 'Coming soon',
    image: img4,
    printfulUrl: 'https://litititil.printful.me/',
    accentIndex: 2,
  },
  {
    id: 5,
    title: 'Framed Print',
    category: 'Photography',
    description:
      'Ready-to-hang framed giclée print. Solid wood frame, archival white matting, UV-protective plexiglass. Ships fully assembled.',
    sizes: ['11×14"', '16×20"', '20×24"'],
    price: 'Coming soon',
    image: img5,
    printfulUrl: 'https://litititil.printful.me/',
    accentIndex: 0,
  },
  {
    id: 6,
    title: 'Poster Print',
    category: 'Photography',
    description:
      'Affordable high-impact poster on semi-gloss paper. Perfect for home, studio, or office. Ships rolled in a protective tube.',
    sizes: ['18×24"', '24×36"'],
    price: 'Coming soon',
    image: img6,
    printfulUrl: 'https://litititil.printful.me/',
    accentIndex: 2,
  },
]

const STORE_URL = 'https://litititil.printful.me/'

// ─── Component ────────────────────────────────────────────────────────────────
export default function Shop() {
  const headerRef = useRef(null)
  const gridRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header fade-in
      gsap.from(headerRef.current?.children, {
        y: 60,
        opacity: 0,
        stagger: 0.12,
        duration: 1,
        ease: 'power4.out',
        delay: 0.1,
      })

      // Grid cards stagger on scroll
      const cards = gridRef.current?.querySelectorAll('article')
      if (cards) {
        gsap.from(cards, {
          y: 70,
          opacity: 0,
          stagger: 0.1,
          duration: 0.9,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 80%',
          },
        })
      }
    })
    return () => ctx.revert()
  }, [])

  return (
    <main className="bg-[#080808] min-h-screen">
      {/* ══════════════════════════════════════════════════════════════
          PAGE HEADER — Crimson block
      ══════════════════════════════════════════════════════════════ */}
      <header
        className="bg-[#E75909] pt-32 pb-20 px-6 md:px-12"
        data-cursor-color="#E75909"
      >
        <div ref={headerRef} className="max-w-7xl mx-auto">
          <p className="font-mono text-[10px] text-white/50 uppercase tracking-[0.3em] mb-4">
            Work / Shop
          </p>
          <h1 className="font-display text-[14vw] md:text-[10vw] leading-none text-white uppercase">
            Shop
          </h1>
          <p className="font-mono text-xs text-white/70 mt-6 max-w-lg leading-relaxed">
            Prints, canvas, and merch. Each piece produced on demand through our fulfillment partner, Printful.
          </p>
        </div>
      </header>

      {/* ══════════════════════════════════════════════════════════════
          CATEGORY LABELS
      ══════════════════════════════════════════════════════════════ */}
      <div className="px-6 md:px-12 pt-16 pb-6 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-6">
          <div className="flex flex-wrap gap-6">
            <span className="font-mono text-xs text-[#5B8C5A] uppercase tracking-widest">
              Apparel
            </span>
            <span className="font-mono text-xs text-white/20 uppercase tracking-widest">·</span>
            <span className="font-mono text-xs text-[#5B8C5A] uppercase tracking-widest">
              Photography Prints
            </span>
            <span className="font-mono text-xs text-white/20 uppercase tracking-widest">·</span>
            <span className="font-mono text-xs text-[#5B8C5A] uppercase tracking-widest">
              Merch &amp; Accessories
            </span>
          </div>
          <a
            href={STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[10px] uppercase tracking-widest text-white/40 hover:text-[#5B8C5A] transition-colors duration-200"
          >
            Browse full store ↗
          </a>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════
          PRODUCT GRID
      ══════════════════════════════════════════════════════════════ */}
      <section className="px-6 md:px-12 py-12" aria-label="Products">
        <div
          ref={gridRef}
          className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </section>


      {/* ══════════════════════════════════════════════════════════════
          CUSTOM / COMMISSION NOTE
      ══════════════════════════════════════════════════════════════ */}
      <section
        className="bg-[#080808] border-t border-white/10 px-6 md:px-12 py-16"
        data-cursor-color="#ffffff"
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <h2 className="font-display text-3xl md:text-5xl text-white uppercase">
              Custom Pieces or Commissions?
            </h2>
            <p className="font-mono text-xs text-white/40 mt-3 max-w-md leading-relaxed">
              Need a piece not listed, or want to commission something unique?
              Get in touch directly.
            </p>
          </div>
          <Link
            to="/about#contact"
            className="flex-shrink-0 font-mono text-xs uppercase tracking-widest border border-white/30 text-white px-8 py-4 hover:border-[#5B8C5A] hover:text-[#5B8C5A] transition-colors duration-200"
          >
            Contact →
          </Link>
        </div>
      </section>
    </main>
  )
}
