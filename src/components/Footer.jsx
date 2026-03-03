import { Link } from 'react-router-dom'

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/shop', label: 'Shop' },
  { to: '/about', label: 'About' },
]

const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://www.instagram.com/litititil/' },
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61556896525191' },
  { label: 'YouTube', href: 'https://www.youtube.com/@LITITITIL' },
]

export default function Footer() {
  return (
    <footer
      className="bg-[#080808] border-t border-[#5B8C5A]"
      role="contentinfo"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="sm:col-span-2">
            <Link
              to="/"
              className="font-display text-6xl tracking-[0.25em] text-white hover:text-[#5B8C5A] transition-colors duration-200 block mb-3"
            >
              LITITITIL
            </Link>
            <p className="font-mono text-xs text-white/30 uppercase tracking-widest leading-relaxed">
              Photography &amp; Video
            </p>
          </div>

          {/* Navigate */}
          <nav aria-label="Footer navigation">
            <h2 className="font-mono text-xs text-[#5B8C5A] uppercase tracking-widest mb-5">Navigate</h2>
            <ul className="flex flex-col gap-3" role="list">
              {NAV_LINKS.map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="font-mono text-xs text-white/50 hover:text-white transition-colors uppercase tracking-widest"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social */}
          <div>
            <h2 className="font-mono text-xs text-[#5B8C5A] uppercase tracking-widest mb-5">Follow</h2>
            <ul className="flex flex-col gap-3" role="list">
              {SOCIAL_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs text-white/50 hover:text-white transition-colors uppercase tracking-widest"
                  >
                    {label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <p className="font-mono text-xs text-white/20 uppercase tracking-widest">
            &copy; {new Date().getFullYear()} LITITITIL. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
