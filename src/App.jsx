import { useEffect, useRef } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'
import Home from './pages/Home'
import Gallery from './pages/Gallery'
import Shop from './pages/Shop'
import About from './pages/About'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.normalizeScroll(true)

// Rotate through block colors on each route change
const WIPE_COLORS = ['#5B8C5A', '#CFD186', '#E75909', '#52414C']
let wipeIdx = 0

function PageTransitionWrap({ children }) {
  const overlayRef = useRef(null)
  const location = useLocation()
  const isFirst = useRef(true)

  useEffect(() => {
    const hash = location.hash

    if (hash) {
      // After the page transition completes (~900ms), scroll to the anchor
      setTimeout(() => {
        const el = document.querySelector(hash)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 900)
    } else {
      window.scrollTo(0, 0)
    }

    if (isFirst.current) {
      isFirst.current = false
      return
    }

    const color = WIPE_COLORS[wipeIdx % WIPE_COLORS.length]
    wipeIdx++

    const overlay = overlayRef.current
    gsap.timeline()
      .set(overlay, {
        scaleX: 0,
        transformOrigin: 'left center',
        backgroundColor: color,
        visibility: 'visible',
      })
      .to(overlay, { scaleX: 1, duration: 0.38, ease: 'power3.in' })
      .to(overlay, {
        scaleX: 0,
        transformOrigin: 'right center',
        duration: 0.38,
        ease: 'power3.out',
        delay: 0.06,
      })
      .set(overlay, { visibility: 'hidden' })
  }, [location.pathname])

  return (
    <>
      <div
        ref={overlayRef}
        className="page-wipe"
        aria-hidden="true"
      />
      {children}
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <PageTransitionWrap>
        <CustomCursor />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/about" element={<About />} />
        </Routes>
        <Footer />
      </PageTransitionWrap>
    </BrowserRouter>
  )
}
