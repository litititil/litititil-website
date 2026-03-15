import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const NAV_LINKS = [
  { to: '/gallery', label: 'Gallery' },
  { to: '/shop', label: 'Shop' },
  { to: '/about', label: 'About' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const lastScrollY = useRef(0)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY
      setScrolled(y > 60)
      // Hide on scroll down, show on scroll up
      if (y > lastScrollY.current && y > 300) {
        setHidden(true)
      } else {
        setHidden(false)
      }
      lastScrollY.current = y
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => setMenuOpen(false), [location.pathname])

  return (
    <header
      role="banner"
      className={[
        'fixed top-0 left-0 right-0 z-[500]',
        'transition-all duration-500',
        scrolled
          ? 'bg-[#080808] border-b border-[#5B8C5A] backdrop-blur-sm'
          : 'bg-transparent',
        hidden ? '-translate-y-full' : 'translate-y-0',
      ].join(' ')}
    >
      <nav
        className="flex items-center justify-between px-6 md:px-12 py-5"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 font-display text-[1.75rem] tracking-[0.25em] text-white hover:text-[#5B8C5A] transition-colors duration-200"
          aria-label="LITITITIL — Home"
        >
          <img
            src="https://pub-289f980fa1124616af5271ba637f67e8.r2.dev/smol%20bnw%20logo.png"
            alt=""
            aria-hidden="true"
            className="h-[1.75rem] w-auto -translate-y-[3px]"
          />
          LITITITIL
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-10" role="list">
          {NAV_LINKS.map(({ to, label }) => (
            <li key={to}>
              <Link
                to={to}
                className={[
                  'font-mono text-xs uppercase tracking-[0.2em] transition-colors duration-200',
                  location.pathname === to
                    ? 'text-[#5B8C5A]'
                    : 'text-white hover:text-[#5B8C5A]',
                ].join(' ')}
                aria-current={location.pathname === to ? 'page' : undefined}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="md:hidden font-mono text-xs uppercase tracking-[0.2em] text-white hover:text-[#5B8C5A] transition-colors"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? '[ CLOSE ]' : '[ MENU ]'}
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className={[
          'md:hidden overflow-hidden transition-all duration-500',
          menuOpen ? 'max-h-screen' : 'max-h-0',
        ].join(' ')}
        aria-hidden={!menuOpen}
      >
        <div className="bg-[#080808] border-t border-[#5B8C5A] px-6 py-10">
          <ul className="flex flex-col gap-8" role="list">
            {NAV_LINKS.map(({ to, label }) => (
              <li key={to}>
                <Link
                  to={to}
                  className={[
                    'font-display text-5xl uppercase block transition-colors duration-200',
                    location.pathname === to ? 'text-[#5B8C5A]' : 'text-white hover:text-[#5B8C5A]',
                  ].join(' ')}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  )
}
