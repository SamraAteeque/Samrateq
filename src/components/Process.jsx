import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { process } from '../data/content'
import { gsap, ScrollTrigger } from '../lib/gsapSetup'

export default function Process() {
  const sectionRef = useRef(null)
  const fillRef = useRef(null)
  const stepsRef = useRef([])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    // 1. Line fill animation
    const lineTween = gsap.fromTo(
      fillRef.current,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          end: 'bottom 60%',
          scrub: true,
        },
      }
    )

    // 2. Dots activation animation
    const triggers = []
    stepsRef.current.forEach((stepEl, index) => {
      if (!stepEl) return
      const dot = stepEl.querySelector('.timeline-dot')
      if (!dot) return

      const trigger = ScrollTrigger.create({
        trigger: stepEl,
        start: 'top 65%',
        onEnter: () => {
          gsap.to(dot, {
            scale: 1.4,
            backgroundColor: '#ffffff',
            borderColor: '#ffffff',
            boxShadow: '0 0 16px rgba(255, 255, 255, 0.9)',
            duration: 0.35,
            ease: 'back.out(1.7)',
          })
          dot.classList.add('is-active')
        },
        onLeaveBack: () => {
          gsap.to(dot, {
            scale: 1.0,
            backgroundColor: 'transparent',
            borderColor: 'rgba(255, 255, 255, 0.4)',
            boxShadow: 'none',
            duration: 0.3,
            ease: 'power2.inOut',
          })
          dot.classList.remove('is-active')
        }
      })
      triggers.push(trigger)
    })

    return () => {
      lineTween.scrollTrigger && lineTween.scrollTrigger.kill()
      lineTween.kill()
      triggers.forEach(t => t.kill())
    }
  }, [])

  return (
    <section id="process" ref={sectionRef} className="relative bg-crimson text-paper py-28 md:py-36">
      <div className="grain" />
      <div className="max-w-5xl mx-auto px-6 md:px-10">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6 }}
          className="eyebrow text-paper/90 mb-4"
        >
          How It Works
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="font-display font-medium text-3xl md:text-5xl mb-16 md:mb-20 text-white"
        >
          Four stages. No shortcuts.
        </motion.h2>

        {/* Rail column + content column share one coordinate space so the
            line and the dots are always pixel-aligned, on every screen size. */}
        <div className="relative flex flex-col gap-16 md:gap-20">
          <div className="absolute left-[7px] md:left-[11px] top-2 bottom-2 w-px bg-paper/15" />
          <div
            ref={fillRef}
            style={{ transformOrigin: 'top' }}
            className="absolute left-[7px] md:left-[11px] top-2 bottom-2 w-px bg-white"
          />

          {process.map((step, i) => (
            <motion.div
              key={step.index}
              ref={el => stepsRef.current[i] = el}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className="relative flex gap-6 md:gap-12"
            >
              <div className="w-[15px] md:w-[23px] flex-shrink-0 flex justify-center pt-1.5">
                <span className="timeline-dot w-3 h-3 rounded-full border border-white/40 bg-transparent ring-4 ring-crimson-deep transition-all duration-300" />
              </div>
              <div>
                <span className="eyebrow text-paper/40">{step.index}</span>
                <h3 className="font-display text-2xl md:text-3xl font-medium mt-3 mb-3 text-white">{step.name}</h3>
                <p className="text-paper/75 leading-relaxed max-w-md">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
