import { motion } from 'framer-motion'
import { FiCreditCard, FiArrowRight } from 'react-icons/fi'
import { siteConfig } from '../siteConfig'

export default function Promo() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl"
        >
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#00E5FF]/20 via-[#7B2FFF]/20 to-[#00E5FF]/10" />
          <div className="absolute inset-0 border border-[#00E5FF]/20 rounded-3xl" />
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#00E5FF]/15 rounded-full blur-[80px]" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-[#7B2FFF]/15 rounded-full blur-[80px]" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 p-8 md:p-12">
            {/* Left */}
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00E5FF]/15 border border-[#00E5FF]/30 mb-4">
                <FiCreditCard className="w-3.5 h-3.5 text-[#00E5FF]" />
                <span className="text-[#00E5FF] text-xs font-semibold tracking-wide uppercase">Nueva Funcionalidad</span>
              </div>
              <h2
                className="text-3xl sm:text-4xl font-black text-white mb-3"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                {siteConfig.promo.title}{' '}
                <span className="bg-gradient-to-r from-[#00E5FF] to-[#7B2FFF] bg-clip-text text-transparent">
                  {siteConfig.promo.subtitle}
                </span>
              </h2>
              <p className="text-[#8A8AA0] text-base mb-6 max-w-md">
                {siteConfig.promo.desc}
              </p>
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#00E5FF] to-[#7B2FFF] text-black font-bold shadow-xl shadow-[#00E5FF]/25 hover:opacity-90 transition-opacity"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                Cotizar Ahora
                <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            {/* Right - promo image */}
            <div className="flex-shrink-0">
              <motion.div
                whileInView={{ rotate: [0, 2, -2, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="w-56 h-56 md:w-72 md:h-72 rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-[#00E5FF]/10"
              >
                <img
                  src={siteConfig.promo.image}
                  alt="Paga con tarjeta"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
