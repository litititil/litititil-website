import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'


const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID

// ─── Component ────────────────────────────────────────────────────────────────
export default function About() {
  const heroTextRef = useRef(null)
  const bioRef = useRef(null)

  const contactRef = useRef(null)
  const [formStatus, setFormStatus] = useState('idle') // 'idle' | 'loading' | 'success' | 'error'

  async function handleSubmit(e) {
    e.preventDefault()
    setFormStatus('loading')
    const data = Object.fromEntries(new FormData(e.target))
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: JSON.stringify(data),
      })
      if (res.ok) {
        setFormStatus('success')
        e.target.reset()
      } else {
        setFormStatus('error')
      }
    } catch {
      setFormStatus('error')
    }
  }

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero text entrance
      gsap.from(heroTextRef.current?.children, {
        y: 60,
        opacity: 0,
        stagger: 0.12,
        duration: 1.1,
        ease: 'power4.out',
        delay: 0.15,
      })

      // Bio sections
      gsap.from(bioRef.current?.querySelectorAll('.bio-block'), {
        y: 50,
        opacity: 0,
        stagger: 0.15,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: bioRef.current,
          start: 'top 75%',
        },
      })


      // Contact form
      gsap.from(contactRef.current?.children, {
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: contactRef.current,
          start: 'top 80%',
        },
      })
    })

    return () => ctx.revert()
  }, [])

  // Load Behold widget script
  useEffect(() => {
    const existing = document.querySelector('script[src="https://w.behold.so/widget.js"]')
    if (existing) existing.remove()
    const s = document.createElement('script')
    s.type = 'module'
    s.src = 'https://w.behold.so/widget.js'
    document.head.appendChild(s)
    return () => s.remove()
  }, [])

  return (
    <main className="bg-[#080808]">

      {/* ══════════════════════════════════════════════════════════════
          SECTION 1 — Hero Split: Portrait + Cobalt intro panel
      ══════════════════════════════════════════════════════════════ */}
      <section
        className="min-h-screen grid md:grid-cols-2"
        aria-label="About hero"
        data-cursor-color="#5B8C5A"
      >
        {/* Portrait */}
        <div className="relative overflow-hidden bg-[#111] min-h-[60vh] md:min-h-screen pt-20 md:pt-0">
          <img
            src="https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/litititil-photos/B25_2827.jpg"
            alt="Benjamin Johnson — litititil"
            className="w-full h-full object-cover"
            style={{ minHeight: '100%' }}
          />
          <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#5B8C5A]" />
        </div>

        {/* Cobalt text panel */}
        <div
          className="flex flex-col justify-end p-8 md:p-16 pb-16 bg-[#5B8C5A]"
          data-cursor-color="#5B8C5A"
        >
          <div ref={heroTextRef}>
            <p className="font-mono text-[10px] text-white/50 uppercase tracking-[0.3em] mb-5">
              Madison, WIS.
            </p>
            <div className="flex items-end justify-between mb-8">
              <h1 className="font-display text-[14vw] md:text-[8vw] leading-none text-white uppercase">
                Look<br />Small
              </h1>
              <img
                src="https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/bio%20pic%201.png"
                alt="Benjamin Johnson"
                className="w-20 h-20 md:w-28 md:h-28 rounded-full object-cover flex-shrink-0"
              />
            </div>
            <div className="space-y-4 max-w-sm">
              <p className="font-mono text-xs text-white/80 leading-relaxed">
                In an era defined by panoramic digital noise and the relentless
                scale of the big picture, Benjamin Johnson is asking his audience
                to do something radical.
              </p>
              <p className="font-mono text-xs text-white/80 leading-relaxed">
                He wants them to squint.
              </p>
              <p className="font-mono text-xs text-white/60 leading-relaxed">
                Operating under the digital moniker litititil, the Madison-based
                photographer has transformed his practice into a virtual gallery
                dedicated to the flora and fauna that typically exist beneath the
                threshold of human notice.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          SECTION 2 — Bio deep-dive (dark)
      ══════════════════════════════════════════════════════════════ */}
      <section
        className="bg-[#080808] px-6 md:px-12 py-24 md:py-32"
        ref={bioRef}
        aria-label="Artist biography"
        data-cursor-color="#ffffff"
      >
        <div className="max-w-7xl mx-auto">

          {/* Lede */}
          <div className="bio-block max-w-3xl mb-20">
            <p className="font-mono text-[10px] text-[#5B8C5A] uppercase tracking-widest mb-6">
              The Work
            </p>
            <p className="font-mono text-sm text-white/70 leading-relaxed">
              His work is primarily rooted in the seasonal shifts of the University
              of Wisconsin–Madison Arboretum and the crystalline geography of Lake
              Mendota — a poignant reminder that the most dramatic narratives in
              nature often unfold on a scale of millimetres.
            </p>
          </div>

          {/* Three editorial sections */}
          <div className="grid md:grid-cols-3 gap-12 md:gap-8">

            {/* I — Architecture of the Small */}
            <div className="bio-block">
              <h2 className="font-display text-3xl md:text-4xl text-[#5B8C5A] uppercase mb-6 leading-tight">
                The Architecture<br />of the Small
              </h2>
              <div className="space-y-4">
                <p className="font-mono text-xs text-white/55 leading-relaxed">
                  Johnson's portfolio is defined by a technical reverence for
                  structural symmetry. Whether documenting the dormant buds of a
                  Wisconsin winter or the specialised anatomy of local insects,
                  he treats his subjects with the formal gravity of classical
                  sculpture.
                </p>
                <p className="font-mono text-xs text-white/55 leading-relaxed">
                  By stripping away the chaotic context of the forest floor and
                  focusing on singular points of growth or anatomical detail,
                  Johnson highlights the sophisticated engineering inherent in
                  the natural world.
                </p>
                <p className="font-mono text-xs text-white/40 leading-relaxed">
                  Organic matter is often rendered with such crispness that it
                  begins to resemble the precision of digital design brought into
                  the physical realm.
                </p>
              </div>
            </div>

            {/* II — A Scientific Lens */}
            <div className="bio-block">
              <h2 className="font-display text-3xl md:text-4xl text-[#52414C] uppercase mb-6 leading-tight">
                A Scientific<br />Lens
              </h2>
              <div className="space-y-4">
                <p className="font-mono text-xs text-white/55 leading-relaxed">
                  Johnson's entomological studies introduce a sense of alien drama.
                  He frequently captures creatures that appear as evolutionary
                  hybrids, bridging the gap between the familiar and the surreal —
                  less traditional wildlife photography, more a deep and patient
                  engagement with biology.
                </p>
                <p className="font-mono text-xs text-white/55 leading-relaxed">
                  The process is one of physical endurance and extreme proximity.
                  He moves through dense thickets of aggressive mosquitoes and
                  across the precarious, shifting surfaces of frozen lakes.
                </p>
                <p className="font-mono text-xs text-white/40 leading-relaxed">
                  This commitment requires remaining still enough to witness
                  minute behaviours — the complex mechanics of egg laying, the
                  rare appearance of parasitic wasps.
                </p>
              </div>
            </div>

            {/* III — The Minimalist Shift */}
            <div className="bio-block">
              <h2 className="font-display text-3xl md:text-4xl text-[#CFD186] uppercase mb-6 leading-tight">
                The Minimalist<br />Shift
              </h2>
              <div className="space-y-4">
                <p className="font-mono text-xs text-white/55 leading-relaxed">
                  Recently, Johnson's work has expanded into the geological. He
                  has been exploring the abstract textures of lake ice — a move
                  toward minimalism. He trades the vibrant, saturated greens of
                  summer for a palette of deep blacks and milky whites.
                </p>
                <p className="font-mono text-xs text-white/55 leading-relaxed">
                  These studies in frozen gas and splintered light offer a stark
                  contrast to his biological portraits.
                </p>
                <p className="font-mono text-xs text-white/40 leading-relaxed">
                  They reveal an artist equally comfortable with the fleeting
                  life of a dragonfly and the static, temporary art of a
                  deep freeze.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          SECTION 4 — Instagram Feed
      ══════════════════════════════════════════════════════════════ */}
      <section
        className="bg-[#080808] py-24"
        aria-label="Instagram feed"
        data-cursor-color="#ffffff"
      >
        <div className="px-6 md:px-12 max-w-7xl mx-auto mb-12">
          <p className="font-mono text-[10px] text-[#5B8C5A] uppercase tracking-widest mb-3">
            On Instagram
          </p>
          <h2 className="font-display text-5xl md:text-7xl text-white uppercase">
            Latest Shots
          </h2>
        </div>

        {/* Behold Instagram widget */}
        <div className="px-6 md:px-12">
          <div style={{ maxWidth: '75%', margin: '0 auto' }}>
            <behold-widget feed-id="5cAkwfBrDVtdYZ0ZmZht"></behold-widget>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          SECTION 5 — Contact Form (Acid Green block)
      ══════════════════════════════════════════════════════════════ */}
      <section
        id="contact"
        className="bg-[#CFD186] px-6 md:px-12 py-24 md:py-32"
        aria-label="Contact"
        data-cursor-color="#CFD186"
      >
        <div className="max-w-3xl mx-auto">
          <div ref={contactRef}>
            <p className="font-mono text-[10px] text-[#080808]/50 uppercase tracking-[0.3em] mb-4">
              Get in Touch
            </p>
            <h2 className="font-display text-[14vw] md:text-[9vw] text-[#080808] uppercase leading-none mb-12">
              Let's<br />Work
            </h2>

            {formStatus === 'success' ? (
              <div className="py-16 text-center">
                <div className="w-8 h-[2px] bg-[#080808] mx-auto mb-6" />
                <p className="font-display text-4xl text-[#080808] uppercase mb-4">Message Sent</p>
                <p className="font-mono text-xs text-[#080808]/60 uppercase tracking-widest">
                  Thanks — I'll be in touch soon.
                </p>
                <button
                  onClick={() => setFormStatus('idle')}
                  className="mt-8 font-mono text-xs uppercase tracking-widest border-b border-[#080808]/40 text-[#080808]/60 hover:text-[#080808] transition-colors"
                >
                  Send another →
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-8"
                aria-label="Contact form"
              >
                <div>
                  <label
                    htmlFor="name"
                    className="font-mono text-[10px] text-[#080808]/50 uppercase tracking-widest block mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    autoComplete="name"
                    className="w-full bg-transparent border-b-2 border-[#080808] text-[#080808] font-mono text-sm py-3 focus:outline-none focus:border-[#5B8C5A] transition-colors placeholder-[#080808]/25 tracking-wide"
                    placeholder="Full name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="font-mono text-[10px] text-[#080808]/50 uppercase tracking-widest block mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    autoComplete="email"
                    className="w-full bg-transparent border-b-2 border-[#080808] text-[#080808] font-mono text-sm py-3 focus:outline-none focus:border-[#5B8C5A] transition-colors placeholder-[#080808]/25 tracking-wide"
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="font-mono text-[10px] text-[#080808]/50 uppercase tracking-widest block mb-2"
                  >
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    className="w-full bg-transparent border-b-2 border-[#080808] text-[#080808] font-mono text-sm py-3 focus:outline-none focus:border-[#5B8C5A] transition-colors placeholder-[#080808]/25 tracking-wide"
                    placeholder="Commission · Print Enquiry · Collaboration…"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="font-mono text-[10px] text-[#080808]/50 uppercase tracking-widest block mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    className="w-full bg-transparent border-b-2 border-[#080808] text-[#080808] font-mono text-sm py-3 focus:outline-none focus:border-[#5B8C5A] transition-colors resize-none placeholder-[#080808]/25 tracking-wide"
                    placeholder="Tell me about your project…"
                  />
                </div>

                {formStatus === 'error' && (
                  <p className="font-mono text-[10px] text-[#E75909] uppercase tracking-widest">
                    Something went wrong — please try again.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={formStatus === 'loading'}
                  className="font-mono text-xs uppercase tracking-widest bg-[#080808] text-white px-10 py-5 hover:bg-[#5B8C5A] transition-colors duration-200 disabled:opacity-50"
                >
                  {formStatus === 'loading' ? 'Sending…' : 'Send Message →'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
