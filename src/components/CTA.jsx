import { motion } from 'framer-motion'
import { FiArrowRight } from 'react-icons/fi'
import { siteConfig } from '../siteConfig'

export default function CTA() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative text-center p-12 md:p-16 rounded-3xl overflow-hidden"
        >
          {/* BG */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#0D0D18] to-[#0A0A0F]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#00E5FF]/10 via-transparent to-[#7B2FFF]/10" />
          <div className="absolute inset-0 border border-white/8 rounded-3xl" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-[#00E5FF]/10 rounded-full blur-[80px]" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-[#7B2FFF]/10 rounded-full blur-[80px]" />

          <div className="relative z-10">
            <span className="text-[#00E5FF] text-sm font-semibold tracking-widest uppercase mb-4 block">
              ¿Listo para mudarte?
            </span>
            <h2
              className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-6 leading-tight"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Cotiza tu mudanza{' '}
              <span className="bg-gradient-to-r from-[#00E5FF] to-[#7B2FFF] bg-clip-text text-transparent">
                hoy mismo
              </span>
            </h2>
            <p className="text-[#8A8AA0] text-lg mb-10 max-w-xl mx-auto">
              Contáctanos por WhatsApp y recibe una cotización personalizada. Respondemos rápido.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#00E5FF] to-[#7B2FFF] text-black font-bold text-lg shadow-2xl shadow-[#00E5FF]/30 hover:opacity-90 hover:scale-105 transition-all duration-300"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Cotizar por WhatsApp
                <FiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href={`tel:${siteConfig.phone}`}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-white/20 bg-white/5 text-white font-semibold text-lg hover:bg-white/10 transition-all duration-300"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                Llamar al {siteConfig.phone}
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
