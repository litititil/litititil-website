import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import VideoScrubber from '../components/VideoScrubber'

const GALLERY_POOL = [
  { src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_2508.jpg',                 category: 'Landscape' },
  { src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_2517.jpg',                 category: 'Flora'     },
  { src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_2827.jpg',                 category: 'Landscape' },
  { src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/bark1.jpg',                    category: 'Abstract'  },
  { src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/blazingstar1.jpg',             category: 'Flora'     },
  { src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/blazingstart2.jpg',            category: 'Flora'     },
  { src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/candystripe1.jpg',             category: 'Flora'     },
  { src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/juniper1_1.jpg',               category: 'Flora'     },
  { src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/cellarmama.jpg',               category: 'Fauna'     },
  { src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/monarchcat2.jpg',              category: 'Fauna'     },
  { src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/mouse eye 1_1.jpg',            category: 'Fauna'     },
  { src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/robbersnack~2.jpg',            category: 'Fauna'     },
  { src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_0722.jpg',                 category: 'Landscape' },
  { src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_6913.jpg',                 category: 'Fauna'     },
  { src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_7017.jpg',                 category: 'Flora'     },
  { src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_7304.jpg',                 category: 'Landscape' },
  { src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_7881 (1).jpg',             category: 'Landscape' },
  { src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_7991 (1).jpg',             category: 'Abstract'  },
  { src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_8090.jpg',                 category: 'Abstract'  },
  { src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_8505.jpg',                 category: 'Landscape' },
  { src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_8601.jpg',                 category: 'Landscape' },
  { src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_8869.jpg',                 category: 'Landscape' },
  { src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_9562.jpg',                 category: 'Fauna'     },
  { src: 'https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_9726 (1).jpg',             category: 'Fauna'     },
]

const TEASER_IMAGES = [...GALLERY_POOL].sort(() => Math.random() - 0.5).slice(0, 7)

export default function Home() {
  const heroTitleRef = useRef(null)
  const heroCTARef = useRef(null)
  const gallerySectionRef = useRef(null)
  const scrollTrackRef = useRef(null)
  const aboutRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ── Hero entrance ──
      gsap.from([heroTitleRef.current, heroCTARef.current], {
        y: 80,
        opacity: 0,
        duration: 1.3,
        ease: 'power4.out',
        stagger: 0.15,
        delay: 0.2,
      })

      // ── Gallery images stagger in on scroll ──
      const cards = scrollTrackRef.current?.querySelectorAll('.teaser-card')
      if (cards) {
        gsap.from(cards, {
          opacity: 0,
          y: 40,
          stagger: 0.08,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: gallerySectionRef.current,
            start: 'top 80%',
          },
        })
      }

      // ── About blurb fade-in ──
      gsap.from(aboutRef.current?.children, {
        y: 50,
        opacity: 0,
        stagger: 0.12,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: aboutRef.current,
          start: 'top 78%',
        },
      })
    })

    return () => ctx.revert()
  }, [])

  // Arrow button scroll handler
  const scrollBy = (dir) => {
    const track = scrollTrackRef.current
    if (!track) return
    const amount = track.offsetWidth * 0.75
    track.scrollBy({ left: dir * amount, behavior: 'smooth' })
  }

  return (
    <main>
      {/* ══════════════════════════════════════════════════════════════
          SECTION 1 — Hero
      ══════════════════════════════════════════════════════════════ */}
      <section
        className="relative h-screen w-full overflow-hidden flex items-end"
        aria-label="Hero"
        data-cursor-color="#5B8C5A"
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_2508.jpg"
          className="absolute inset-0 w-full h-full object-cover"
          aria-hidden="true"
        >
          <source src="https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/B25_2539.mp4" type="video/mp4" />
        </video>

        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(to bottom, rgba(8,8,8,0.15) 0%, rgba(8,8,8,0.5) 60%, rgba(8,8,8,0.92) 100%)',
          }}
        />
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#5B8C5A]" />

        <div className="relative z-10 w-full px-6 md:px-12 pb-16 md:pb-20">
          <div ref={heroTitleRef}>
            <p className="font-mono text-xs text-white/40 uppercase tracking-[0.3em] mb-5">
              Photography &amp; Video — Est. 2023
            </p>
            <h1
              className="font-display leading-none uppercase whitespace-nowrap text-[15vw] md:text-[10vw] text-[#080808]"
              style={{ textShadow: '0 0 40px #ffffff, 0 0 80px #ffffff66', WebkitTextStroke: '2px #52414C' }}
            >
              LITITITIL
            </h1>
          </div>

          <div ref={heroCTARef} className="flex flex-wrap items-center gap-4 mt-10">
            <Link
              to="/gallery"
              className="font-mono text-xs uppercase tracking-widest bg-[#5B8C5A] text-white px-8 py-4 hover:bg-white hover:text-[#080808] transition-colors duration-200"
            >
              View Work
            </Link>
            <Link
              to="/shop"
              className="font-mono text-xs uppercase tracking-widest border border-white/30 text-white/70 px-8 py-4 hover:border-white hover:text-white transition-colors duration-200"
            >
              Shop Prints
            </Link>
          </div>
        </div>

        <div
          className="absolute bottom-8 right-6 md:right-12 font-mono text-[10px] text-white/30 uppercase tracking-widest"
          aria-hidden="true"
          style={{ writingMode: 'vertical-rl' }}
        >
          Scroll ↓
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          SECTION 2 — Video Scrubber
      ══════════════════════════════════════════════════════════════ */}
      <VideoScrubber
        src="https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/scrubber.mp4"
        texts={[]}
      />

      {/* ══════════════════════════════════════════════════════════════
          SECTION 3 — Horizontal Scroll Gallery Teaser
      ══════════════════════════════════════════════════════════════ */}
      <section
        ref={gallerySectionRef}
        className="bg-[#080808] py-16 md:py-20"
        aria-label="Selected work teaser"
        data-cursor-color="#CFD186"
      >
        {/* Header row */}
        <div className="px-6 md:px-12 flex items-end justify-between mb-8">
          <div>
            <p className="font-mono text-[10px] text-[#CFD186] uppercase tracking-widest mb-2">
              Selected Work
            </p>
            <h2 className="font-display text-5xl md:text-7xl text-white uppercase leading-none">
              The<br />Gallery
            </h2>
          </div>

          {/* Arrow controls */}
          <div className="flex gap-2">
            <button
              onClick={() => scrollBy(-1)}
              aria-label="Scroll left"
              className="w-12 h-12 border border-white/20 text-white/50 hover:border-[#CFD186] hover:text-[#CFD186] transition-colors duration-200 flex items-center justify-center font-mono text-lg"
            >
              ←
            </button>
            <button
              onClick={() => scrollBy(1)}
              aria-label="Scroll right"
              className="w-12 h-12 border border-white/20 text-white/50 hover:border-[#CFD186] hover:text-[#CFD186] transition-colors duration-200 flex items-center justify-center font-mono text-lg"
            >
              →
            </button>
          </div>
        </div>

        {/* Scrollable track */}
        <div
          ref={scrollTrackRef}
          className="flex gap-3 overflow-x-auto px-6 md:px-12 pb-4"
          style={{
            scrollSnapType: 'x mandatory',
            WebkitOverflowScrolling: 'touch',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          <style>{`.teaser-track::-webkit-scrollbar { display: none; }`}</style>

          {TEASER_IMAGES.map((img, i) => (
            <div
              key={i}
              className="teaser-card relative flex-shrink-0 overflow-hidden group"
              style={{
                width: 'clamp(260px, 30vw, 440px)',
                height: 'clamp(320px, 50vh, 600px)',
                scrollSnapAlign: 'start',
              }}
            >
              <img
                src={img.src}
                alt={img.category}
                loading={i < 3 ? 'eager' : 'lazy'}
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Index */}
              <span className="absolute top-4 right-4 font-mono text-[10px] text-white/30">
                {String(i + 1).padStart(2, '0')}
              </span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="px-6 md:px-12 mt-8">
          <Link
            to="/gallery"
            className="font-mono text-xs uppercase tracking-widest bg-[#CFD186] text-[#080808] px-8 py-4 hover:bg-white transition-colors duration-200 inline-block"
          >
            Full Gallery →
          </Link>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          SECTION 4 — About Blurb (Crimson block)
      ══════════════════════════════════════════════════════════════ */}
      <section
        className="bg-[#E75909] px-6 md:px-12 py-28 md:py-36"
        aria-label="About"
        data-cursor-color="#E75909"
      >
        <div ref={aboutRef} className="max-w-5xl">
          <p className="font-mono text-[10px] text-white/50 uppercase tracking-widest mb-6">
            About the Work
          </p>
          <h2 className="font-display text-[14vw] md:text-[9vw] text-white uppercase leading-none mb-12">
            Look<br />Small
          </h2>
          <p className="font-mono text-xs text-white/80 leading-relaxed max-w-xl">
            In a world of panoramic digital noise, Madison photographer Benjamin
            Johnson invites you to slow down and rediscover the beauty in the
            minuscule. By documenting the intricate architecture of dormant buds
            and the alien anatomy of insects, Johnson reveals the sophisticated
            engineering of a natural world that exists just beneath the threshold
            of human notice.
          </p>
          <Link
            to="/about"
            className="inline-block mt-10 font-mono text-xs uppercase tracking-widest border border-white text-white px-8 py-4 hover:bg-white hover:text-[#E75909] transition-colors duration-200"
          >
            Full Bio →
          </Link>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          SECTION 5 — Shop CTA (Magenta block)
      ══════════════════════════════════════════════════════════════ */}
      <section
        className="bg-[#52414C] px-6 md:px-12 py-24 flex flex-col md:flex-row items-start md:items-center justify-between gap-10"
        aria-label="Shop call to action"
        data-cursor-color="#52414C"
      >
        <div>
          <p className="font-mono text-[10px] text-white/50 uppercase tracking-widest mb-4">
            Available Now
          </p>
          <h2 className="font-display text-[13vw] md:text-[7vw] text-white uppercase leading-none">
            Prints &amp;<br />Originals
          </h2>
        </div>
        <Link
          to="/shop"
          className="flex-shrink-0 font-mono text-xs uppercase tracking-widest bg-white text-[#52414C] px-10 py-5 hover:bg-[#080808] hover:text-white transition-colors duration-200"
        >
          Shop Now →
        </Link>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          SECTION 6 — Cobalt Marquee Strip
      ══════════════════════════════════════════════════════════════ */}
      <section
        className="bg-[#5B8C5A] py-5 overflow-hidden"
        aria-hidden="true"
        data-cursor-color="#5B8C5A"
      >
        <div
          className="flex whitespace-nowrap font-display text-4xl text-white uppercase tracking-[0.1em]"
          style={{ animation: 'marquee 18s linear infinite' }}
        >
          {Array.from({ length: 20 }).map((_, i) => (
            <span key={i} className="flex-shrink-0">{'L I T I T I T I\u00A0'}</span>
          ))}
        </div>
        <style>{`
          @keyframes marquee {
            from { transform: translateX(0); }
            to   { transform: translateX(-50%); }
          }
        `}</style>
      </section>
    </main>
  )
}
