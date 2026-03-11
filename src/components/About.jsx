import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#7B2FFF]/8 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Images grid */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-3">
              <img
                src="/post_2.jpg"
                alt="Mudanzas El Istmo"
                className="w-full h-48 object-cover rounded-2xl"
              />
              <img
                src="/post_3.jpg"
                alt="Servicio profesional"
                className="w-full h-48 object-cover rounded-2xl mt-8"
              />
              <img
                src="/post_4.jpg"
                alt="Equipo de mudanzas"
                className="w-full h-48 object-cover rounded-2xl -mt-4"
              />
              <img
                src="/post_5.jpg"
                alt="Acarreos Panamá"
                className="w-full h-48 object-cover rounded-2xl mt-4"
              />
            </div>
            {/* Floating stat */}
            <div className="absolute -bottom-4 -right-4 bg-gradient-to-br from-[#00E5FF] to-[#7B2FFF] rounded-2xl p-4 shadow-2xl">
              <div className="text-black font-black text-2xl" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>5.0 ⭐</div>
              <div className="text-black/80 text-xs font-semibold">Google Reviews</div>
            </div>
          </motion.div>

          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <span className="text-[#00E5FF] text-sm font-semibold tracking-widest uppercase mb-4 block">
              Quiénes Somos
            </span>
            <h2
              className="text-4xl sm:text-5xl font-black text-white mb-6 leading-tight"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Mudanzas con{' '}
              <span className="bg-gradient-to-r from-[#00E5FF] to-[#7B2FFF] bg-clip-text text-transparent">
                propósito
              </span>
            </h2>
            <p className="text-[#8A8AA0] leading-relaxed mb-6 text-base">
              Somos <strong className="text-[#F0F0F5]">Mudanzas El Istmo</strong>, un equipo panameño comprometido con hacer tu mudanza una experiencia sin estrés. Liderados por <strong className="text-[#F0F0F5]">Jhon</strong>, nuestro equipo se distingue por la puntualidad, la comunicación constante y el cuidado extremo de cada artículo.
            </p>
            <p className="text-[#8A8AA0] leading-relaxed mb-8 text-base">
              Desde el primer contacto hasta que el último mueble queda perfectamente ubicado en tu nuevo hogar u oficina, estamos contigo. No solo transportamos cosas — llevamos tu vida a su nuevo capítulo.
            </p>

            {/* Key points */}
            <div className="space-y-3">
              {[
                'Equipo comunicativo durante todo el proceso',
                'Servicio integral: embalaje, traslado y organización',
                'Calificación perfecta 5.0 en Google',
                'Aceptamos pago con tarjeta de crédito/débito',
              ].map((point, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#00E5FF] to-[#7B2FFF] flex items-center justify-center flex-shrink-0">
                    <svg className="w-2.5 h-2.5 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-[#F0F0F5] text-sm">{point}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
