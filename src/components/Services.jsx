import { useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { services } from '../data/content'

// Import generated service assets
import serviceEcommerce from '../assets/service_ecommerce.png'
import serviceBusiness from '../assets/service_business.png'
import servicePortfolio from '../assets/service_portfolio.png'
import serviceWebapp from '../assets/service_webapp.png'

const serviceImages = {
  '01': serviceEcommerce,
  '02': serviceBusiness,
  '03': servicePortfolio,
  '04': serviceWebapp,
}

export default function Services() {
  const [active, setActive] = useState(null)
  const [hoveredIdx, setHoveredIdx] = useState(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 }
  const x = useSpring(mouseX, springConfig)
  const y = useSpring(mouseY, springConfig)

  function handleMouseMove(e) {
    mouseX.set(e.clientX)
    mouseY.set(e.clientY)
  }

  return (
    <section 
      id="services" 
      className="relative bg-crimson text-paper py-28 md:py-36 overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setHoveredIdx(null)}
    >
      <div className="grain" />
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.6 }}
            className="eyebrow text-paper/90"
          >
            What I Build
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.6 }}
            className="eyebrow text-paper/50"
          >
            04 services
          </motion.p>
        </div>

        <div>
          {services.map((service, i) => (
            <motion.div
              key={service.index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              onClick={() => setActive(active === i ? null : i)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setActive(active === i ? null : i)
                }
              }}
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
              tabIndex={0}
              role="button"
              aria-expanded={active === i}
              data-cursor
              className="group relative border-t border-paper/15 py-8 md:py-10 grid md:grid-cols-[auto_1fr_auto] items-baseline gap-4 md:gap-10 cursor-pointer outline-none focus-visible:bg-white/5 px-2 z-10"
            >
              <span className="eyebrow text-paper/40">{service.index}</span>

              <h3 className="font-display text-3xl md:text-5xl font-medium transition-colors duration-300 group-hover:text-blush">
                {service.name}
              </h3>

              <span className="hidden md:inline eyebrow text-paper/40 group-hover:text-paper transition-colors duration-300">
                {active === i ? 'Close' : 'Details'}
              </span>

              <motion.div
                initial={false}
                animate={{ height: active === i ? 'auto' : 0, opacity: active === i ? 1 : 0 }}
                transition={{ duration: 0.4, ease: [0.65, 0, 0.35, 1] }}
                className="md:col-span-3 overflow-hidden"
              >
                <div className="pt-6 max-w-2xl flex flex-col gap-4">
                  <p className="text-paper/80 leading-relaxed">{service.desc}</p>
                  <div className="flex flex-wrap gap-3">
                    {service.tags.map((tag) => (
                      <span key={tag} className="eyebrow border border-paper/20 px-3 py-1.5 rounded-full text-paper/60">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  {/* Mobile-only image preview */}
                  <div className="block md:hidden mt-4 aspect-video w-full overflow-hidden rounded-lg border border-paper/15 shadow-md bg-crimson-deep">
                    <img
                      src={serviceImages[service.index]}
                      alt={service.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
          <div className="border-t border-paper/15" />
        </div>
      </div>

      {/* Dynamic Cursor-following Service Image Preview */}
      <motion.div
        style={{
          position: 'fixed',
          left: x,
          top: y,
          x: '-50%',
          y: '-50%',
          pointerEvents: 'none',
          zIndex: 50,
          width: '280px',
          height: '210px',
        }}
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ 
          scale: hoveredIdx !== null ? 1 : 0.5, 
          opacity: hoveredIdx !== null ? 1 : 0,
          rotate: hoveredIdx !== null ? (hoveredIdx % 2 === 0 ? 6 : -6) : 0
        }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="hidden md:block overflow-hidden rounded-xl border border-paper/15 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.6)] bg-crimson-deep"
      >
        {services.map((service, idx) => (
          <motion.img
            key={service.index}
            src={serviceImages[service.index]}
            alt={service.name}
            className="absolute inset-0 w-full h-full object-cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: hoveredIdx === idx ? 1 : 0 }}
            transition={{ duration: 0.25 }}
          />
        ))}
      </motion.div>
    </section>
  )
}
