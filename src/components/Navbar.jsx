import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX, FiStar } from 'react-icons/fi'
import { siteConfig } from '../siteConfig'

const links = [
  { label: 'Inicio', href: '#hero' },
  { label: 'Servicios', href: '#services' },
  { label: 'Nosotros', href: '#about' },
  { label: 'Reseñas', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contacto', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0A0A0F]/90 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/50'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#00E5FF] to-[#7B2FFF] flex items-center justify-center shadow-lg shadow-[#00E5FF]/20">
              <span className="text-black font-bold text-sm" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>EI</span>
            </div>
            <div className="hidden sm:block">
              <span className="font-bold text-base text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                El Istmo
              </span>
              <div className="flex items-center gap-1 mt-0.5">
                <FiStar className="w-3 h-3 text-[#FFD700] fill-[#FFD700]" />
                <span className="text-[10px] text-[#8A8AA0]">5.0 Google</span>
              </div>
            </div>
          </a>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-[#8A8AA0] hover:text-[#00E5FF] transition-colors duration-200 font-medium"
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#00E5FF] to-[#7B2FFF] text-black font-semibold text-sm hover:opacity-90 transition-opacity shadow-lg shadow-[#00E5FF]/25"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Cotizar Ahora
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 text-white hover:text-[#00E5FF] transition-colors"
          >
            {open ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-[#0A0A0F]/95 backdrop-blur-xl border-t border-white/10"
          >
            <div className="px-4 py-4 flex flex-col gap-4">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-base text-[#F0F0F5] hover:text-[#00E5FF] py-2 border-b border-white/5 transition-colors"
                >
                  {l.label}
                </a>
              ))}
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 py-3 text-center rounded-full bg-gradient-to-r from-[#00E5FF] to-[#7B2FFF] text-black font-semibold"
              >
                Cotizar por WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
