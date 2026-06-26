import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { nav } from '../data/content'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = ['about', 'services', 'work', 'process', 'contact']
    
    const observerOptions = {
      root: null,
      rootMargin: '-40% 0px -50% 0px',
      threshold: 0,
    }

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(`#${entry.target.id}`)
        }
      })
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)
    sections.forEach((id) => {
      const el = document.getElementById(id)
      if (el) {
        observer.observe(el)
      }
    })

    function handleScroll() {
      if (window.scrollY < 120) {
        setActiveSection('')
      }
    }
    window.addEventListener('scroll', handleScroll)

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  function close() {
    setOpen(false)
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-ink/5' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
        <a 
          href="#top" 
          data-cursor 
          className={`font-display italic text-xl tracking-tight transition-colors duration-500 ${
            scrolled ? 'text-ink' : 'text-paper'
          }`}
        >
          Samrateq<span className="text-crimson">.</span>
        </a>

        {/* Centered Glassmorphic Capsule */}
        <nav 
          className={`hidden md:flex items-center gap-8 px-6 py-2.5 rounded-full shadow-lg transition-all duration-500 ${
            scrolled 
              ? 'bg-ink/[0.02] border border-ink/[0.08] shadow-black/[0.02]' 
              : 'bg-paper/5 border border-paper/10 shadow-black/5'
          }`}
        >
          {nav.map((item) => {
            const isActive = activeSection === item.href
            return (
              <a
                key={item.href}
                href={item.href}
                data-cursor
                className={`eyebrow transition-colors duration-300 relative py-1 ${
                  scrolled 
                    ? (isActive ? 'text-crimson font-medium' : 'text-ink/75 hover:text-ink') 
                    : (isActive ? 'text-white font-medium' : 'text-paper/75 hover:text-paper')
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className={`absolute bottom-0 left-0 right-0 h-[1.5px] rounded-full ${
                      scrolled ? 'bg-crimson' : 'bg-white'
                    }`}
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            )
          })}
        </nav>

        {/* Right CTA Button */}
        <a
          href="#contact"
          data-cursor
          className={`hidden md:inline-block eyebrow border rounded-full transition-all duration-300 px-5 py-2.5 ${
            scrolled 
              ? 'border-ink/20 hover:border-crimson text-ink hover:bg-crimson hover:text-paper' 
              : 'border-paper/25 text-paper hover:bg-paper hover:text-crimson'
          }`}
        >
          Start a Project
        </a>

        <button
          data-cursor
          aria-label="Toggle menu"
          className="md:hidden flex flex-col gap-1.5 w-8"
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`h-[1.5px] transition-all duration-300 ${scrolled ? 'bg-ink' : 'bg-paper'} ${open ? 'translate-y-[3px] rotate-45' : ''}`} />
          <span className={`h-[1.5px] transition-all duration-300 ${scrolled ? 'bg-ink' : 'bg-paper'} ${open ? '-translate-y-[3px] -rotate-45' : ''}`} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.65, 0, 0.35, 1] }}
            className="md:hidden bg-paper border-b border-ink/5 overflow-hidden"
          >
            <div className="flex flex-col px-6 pb-8 gap-5">
              {nav.map((item) => {
                const isActive = activeSection === item.href
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={close}
                    className={`eyebrow text-base py-1 hover:text-crimson transition-colors duration-300 flex items-center justify-between ${
                      isActive ? 'text-crimson font-medium' : 'text-ink/85'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-crimson" />
                    )}
                  </a>
                )
              })}
              <a
                href="#contact"
                onClick={close}
                className="eyebrow border border-crimson text-crimson hover:bg-crimson hover:text-paper px-5 py-3 rounded-full text-center mt-2 transition-all duration-300"
              >
                Start a Project
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
