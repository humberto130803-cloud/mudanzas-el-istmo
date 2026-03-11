import { motion } from 'framer-motion'
import { FiStar, FiShield, FiClock, FiCreditCard, FiThumbsUp } from 'react-icons/fi'

const items = [
  { icon: FiStar, label: '5.0 Google', color: '#FFD700' },
  { icon: FiClock, label: 'Puntualidad', color: '#00E5FF' },
  { icon: FiShield, label: '100% Confiable', color: '#7B2FFF' },
  { icon: FiCreditCard, label: 'Pago con Tarjeta', color: '#00E5FF' },
  { icon: FiThumbsUp, label: 'Servicio Completo', color: '#7B2FFF' },
]

export default function TrustBar() {
  return (
    <section className="relative z-10 py-6 border-y border-white/5 bg-[#0A0A0F]/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap justify-center gap-x-10 gap-y-4">
          {items.map(({ icon: Icon, label, color }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex items-center gap-2"
            >
              <Icon className="w-4 h-4" style={{ color }} />
              <span className="text-sm font-medium text-[#F0F0F5]">{label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
