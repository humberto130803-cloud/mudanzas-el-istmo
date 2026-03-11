import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { siteConfig } from '../siteConfig'

function AnimatedNumber({ value }) {
  const [display, setDisplay] = useState('0')
  const hasAnimated = useRef(false)

  const numericValue = parseFloat(value.replace(/[^0-9.]/g, ''))
  const suffix = value.replace(/[0-9.]/g, '')

  return (
    <motion.span
      onViewportEnter={() => {
        if (hasAnimated.current) return
        hasAnimated.current = true
        const start = 0
        const duration = 1.5
        const startTime = Date.now()
        const tick = () => {
          const elapsed = (Date.now() - startTime) / 1000
          const progress = Math.min(elapsed / duration, 1)
          const eased = 1 - Math.pow(1 - progress, 3)
          const current = start + (numericValue - start) * eased
          setDisplay(
            Number.isInteger(numericValue)
              ? Math.floor(current).toString()
              : current.toFixed(1)
          )
          if (progress < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      }}
    >
      {display}{suffix}
    </motion.span>
  )
}

export default function Stats() {
  return (
    <section className="py-20 relative overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="absolute inset-0 bg-gradient-to-r from-[#00E5FF]/5 via-transparent to-[#7B2FFF]/5" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center p-6 rounded-2xl border border-white/8 bg-white/[0.03] backdrop-blur-sm"
            >
              <div
                className="text-4xl sm:text-5xl font-black bg-gradient-to-r from-[#00E5FF] to-[#7B2FFF] bg-clip-text text-transparent mb-2"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                <AnimatedNumber value={stat.value} />
              </div>
              <div className="text-[#8A8AA0] text-sm font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
