import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'

// Scroll-triggered reveal (uses IntersectionObserver, respects reduced motion)
export const Reveal = ({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) => {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className={`reveal ${shown ? 'is-in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

export const Navbar = ({ currentPage, setCurrentPage, menuOpen, setMenuOpen, scrolled, scrollToContact, scrollToPricing }: any) => {
  // This forces the browser to scroll to the top when navigating
  const handleNavClick = (page: string) => {
    setCurrentPage(page)
    setMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const solid = scrolled || currentPage !== 'home' || menuOpen

  const links = [
    { label: 'Services', page: 'services', action: () => handleNavClick('services') },
    { label: 'Why Us', page: 'why-us', action: () => handleNavClick('why-us') },
    { label: 'Pricing', page: '', action: () => { scrollToPricing(); setMenuOpen(false) } },
    { label: 'FAQ', page: '', action: () => handleNavClick('services') },
    { label: 'Contact', page: '', action: () => { scrollToContact(); setMenuOpen(false) } },
  ]

  return (
    <nav className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${solid ? 'bg-white/85 backdrop-blur-lg border-b border-slate-200/70' : 'bg-transparent'}`}>
      <div className="mx-auto max-w-7xl px-5 md:px-6 h-16 flex items-center justify-between">
        <button onClick={() => handleNavClick('home')} className="flex items-center gap-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded-md" aria-label="Dovlix home">
          <span className="text-xl font-semibold tracking-tight text-slate-900">DOV<span className="text-blue-800">LIX</span></span>
        </button>

        <div className="hidden md:flex items-center gap-1 text-sm text-slate-600">
          {links.map((l) => (
            <button
              key={l.label}
              onClick={l.action}
              className={`px-4 py-2 rounded-full hover:bg-slate-100 hover:text-slate-900 transition-colors ${currentPage === l.page && l.page ? 'text-blue-800 font-medium' : ''}`}
            >
              {l.label}
            </button>
          ))}
        </div>

        <button onClick={scrollToContact} className="hidden md:inline-flex items-center gap-2 bg-gradient-to-r from-blue-900 to-blue-700 hover:from-blue-800 hover:to-blue-600 text-white px-5 py-2.5 rounded-full text-sm font-medium shadow-lg shadow-blue-900/15 transition-all active:scale-95">
          Get Started <ArrowRight size={14} />
        </button>

        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-slate-900 p-2 -mr-2" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 px-6 py-6 flex flex-col gap-1 shadow-xl absolute w-full max-h-[calc(100vh-4rem)] overflow-y-auto">
          {links.map((l) => (
            <button key={l.label} onClick={l.action} className="text-left text-lg font-light text-slate-800 py-3 border-b border-slate-100 last:border-0">
              {l.label}
            </button>
          ))}
          <button onClick={() => { scrollToContact(); setMenuOpen(false) }} className="mt-4 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-900 to-blue-700 text-white px-6 py-4 rounded-full text-base font-medium">
            Get Started <ArrowRight size={16} />
          </button>
        </div>
      )}
    </nav>
  )
}

export const Footer = ({ setCurrentPage, scrollToPricing, scrollToContact }: any) => {
  const handleFooterClick = (page: string) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-center md:text-left">
          <button onClick={() => handleFooterClick('home')} className="text-lg font-semibold tracking-tight text-slate-900 hover:opacity-80 transition-opacity">DOV<span className="text-blue-800">LIX</span></button>
          <p className="text-xs text-slate-400 font-light mt-1">The digital engine behind your business.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-slate-500 font-light">
          <button onClick={() => handleFooterClick('services')} className="hover:text-blue-800 transition-colors">Services</button>
          <button onClick={() => handleFooterClick('why-us')} className="hover:text-blue-800 transition-colors">Why Us</button>
          <button onClick={scrollToPricing} className="hover:text-blue-800 transition-colors">Pricing</button>
          <button onClick={() => handleFooterClick('privacy')} className="hover:text-blue-800 transition-colors">Privacy Policy</button>
          <button onClick={scrollToContact} className="hover:text-blue-800 transition-colors">Contact</button>
        </div>
        <div className="text-sm text-slate-500 font-light">
          <a href="mailto:info@dovlix.com" className="hover:text-blue-800 transition-colors">info@dovlix.com</a>
        </div>
      </div>
      <div className="border-t border-slate-100 py-5 text-center text-[11px] text-slate-400 font-light">© 2026 Dovlix Solutions. Engineered in South Africa.</div>
    </footer>
  )
}
