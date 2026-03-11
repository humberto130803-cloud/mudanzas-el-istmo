import { motion } from 'framer-motion'
import { FiHome, FiBriefcase, FiTruck, FiTool, FiPackage, FiMapPin } from 'react-icons/fi'
import { siteConfig } from '../siteConfig'

const iconMap = { FiHome, FiBriefcase, FiTruck, FiTool, FiPackage, FiMapPin }

export default function Services() {
  return (
    <section id="services" className="py-24 relative overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#7B2FFF]/5 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00E5FF]/5 rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#00E5FF] text-sm font-semibold tracking-widest uppercase mb-4 block">
            Lo Que Hacemos
          </span>
          <h2
            className="text-4xl sm:text-5xl font-black text-white mb-4 leading-tight"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Servicios{' '}
            <span className="bg-gradient-to-r from-[#00E5FF] to-[#7B2FFF] bg-clip-text text-transparent">
              integrales
            </span>
          </h2>
          <p className="text-[#8A8AA0] max-w-xl mx-auto">
            Todo lo que necesitas para tu mudanza, en un solo lugar. Desde el embalaje hasta la organización en tu nuevo espacio.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {siteConfig.services.map((service, i) => {
            const Icon = iconMap[service.icon]
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative p-6 rounded-2xl border border-white/8 bg-white/[0.04] backdrop-blur-sm hover:bg-white/[0.08] hover:border-[#00E5FF]/30 transition-all duration-300 cursor-default"
              >
                {/* Glow on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#00E5FF]/0 to-[#7B2FFF]/0 group-hover:from-[#00E5FF]/5 group-hover:to-[#7B2FFF]/5 transition-all duration-300" />

                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00E5FF]/15 to-[#7B2FFF]/15 border border-[#00E5FF]/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    {Icon && <Icon className="w-5 h-5 text-[#00E5FF]" />}
                  </div>

                  <h3
                    className="text-lg font-bold text-white mb-2"
                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                  >
                    {service.title}
                  </h3>
                  <p className="text-[#8A8AA0] text-sm leading-relaxed">{service.desc}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
