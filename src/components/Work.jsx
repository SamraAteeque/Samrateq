import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { work } from '../data/content'
import { gsap, ScrollTrigger } from '../lib/gsapSetup'

// Import generated project assets
import projectAerie from '../assets/project_aeris.png'
import projectLeadHawk from '../assets/project_leadhawk.png'
import projectAwadh from '../assets/project_awadh.png'
import projectSamrateq from '../assets/project_realstate.png'

const projectImages = {
  '01': projectAerie,
  '02': projectLeadHawk,
  '03': projectAwadh,
  '04': projectSamrateq,
}

function WorkItem({ project, i }) {
  const reversed = i % 2 === 1
  const elementRef = useRef(null)
  const [isActive, setIsActive] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    const el = elementRef.current
    if (!el) return

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 55%',
      onEnter: () => setIsActive(true),
      onLeaveBack: () => setIsActive(false),
    })

    return () => {
      trigger.kill()
    }
  }, [])

  const active = isActive || isHovered

  return (
    <div
      ref={elementRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="grid md:grid-cols-2 gap-10 md:gap-16 items-center py-16 md:py-24 border-t border-ink/10 work-item relative z-10"
    >
      <a
        href={project.href || '#'}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor-text="VIEW"
        className={`relative aspect-video overflow-hidden rounded-[12px] group/media border transition-all duration-700 bg-paper-dim ${reversed ? 'md:order-2' : ''} ${active ? 'border-crimson/30 shadow-[0_20px_40px_rgba(162,28,38,0.08)]' : 'border-ink/10 shadow-[0_20px_40px_rgba(0,0,0,0.06)]'
          }`}
      >
        <div
          className="absolute inset-0 w-full h-full transition-transform duration-1000 ease-out"
        >
          <img
            src={projectImages[project.index]}
            alt={project.name}
            className={`w-full h-full object-cover object-top transition-all duration-1000 ease-out ${active
                ? 'filter-none opacity-100 scale-[1.03]'
                : 'filter grayscale contrast-[1.02] brightness-[0.98] opacity-[0.75]'
              }`}
          />
          {/* Subtle overlay gradient */}
          <div className={`absolute inset-0 bg-gradient-to-t from-ink/20 via-transparent to-transparent transition-opacity duration-1000 pointer-events-none ${active ? 'opacity-0' : 'opacity-60'
            }`} />
        </div>
      </a>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
        className={reversed ? 'md:order-1' : ''}
      >
        <div className="eyebrow text-crimson mb-4">{project.index} — {project.role}</div>
        <h3 className="font-display text-3xl md:text-4xl font-medium mb-4">{project.name}</h3>
        <p className="text-mute leading-relaxed max-w-md mb-6">{project.desc}</p>
        <div className="flex flex-wrap gap-3 mb-8">
          {project.tags.map((tag) => (
            <span key={tag} className="eyebrow border border-ink/15 px-3 py-1.5 rounded-full text-ink/60 bg-paper/50">
              {tag}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-6 pointer-events-auto">
          <a
            href={project.href || '#'}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-text="VIEW"
            className="eyebrow text-crimson font-medium hover:text-ink transition-colors duration-300 flex items-center gap-1.5"
          >
            Live Site <span className="text-[10px]">↗</span>
          </a>
        </div>
      </motion.div>
    </div>
  )
}

export default function Work() {
  const containerRef = useRef(null)
  const maskPathRef = useRef(null)
  const [pathData, setPathData] = useState('')

  useEffect(() => {
    function calculateZigzag() {
      const container = containerRef.current
      if (!container) return

      const items = container.querySelectorAll('.work-item')
      if (items.length === 0) return

      const containerRect = container.getBoundingClientRect()
      const points = []

      items.forEach((item, index) => {
        const itemRect = item.getBoundingClientRect()
        const y = itemRect.top - containerRect.top + itemRect.height / 2

        const isMobile = window.innerWidth < 768
        const x = isMobile
          ? (index % 2 === 0 ? containerRect.width * 0.45 : containerRect.width * 0.55)
          : (index % 2 === 0 ? containerRect.width * 0.25 : containerRect.width * 0.75)

        points.push({ x, y })
      })

      if (points.length === 0) return

      let d = `M ${points[0].x},${points[0].y}`
      for (let i = 1; i < points.length; i++) {
        const p0 = points[i - 1]
        const p1 = points[i]

        // Control points create a smooth S-curve. We place control points half-way vertically
        // but horizontally aligned with the start and end point.
        const cp1x = p0.x
        const cp1y = p0.y + (p1.y - p0.y) * 0.5
        const cp2x = p1.x
        const cp2y = p0.y + (p1.y - p0.y) * 0.5

        d += ` C ${cp1x},${cp1y} ${cp2x},${cp2y} ${p1.x},${p1.y}`
      }
      setPathData(d)
    }

    calculateZigzag()
    window.addEventListener('resize', calculateZigzag)
    ScrollTrigger.addEventListener('refresh', calculateZigzag)

    const timer = setTimeout(calculateZigzag, 200)

    return () => {
      window.removeEventListener('resize', calculateZigzag)
      ScrollTrigger.removeEventListener('refresh', calculateZigzag)
      clearTimeout(timer)
    }
  }, [])

  useEffect(() => {
    if (!pathData) return
    const maskPath = maskPathRef.current
    if (!maskPath) return

    const length = maskPath.getTotalLength()
    gsap.set(maskPath, { strokeDasharray: length, strokeDashoffset: length })

    const tween = gsap.to(maskPath, {
      strokeDashoffset: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 35%',
        end: 'bottom 75%',
        scrub: true,
      },
    })

    return () => {
      tween.scrollTrigger && tween.scrollTrigger.kill()
      tween.kill()
    }
  }, [pathData])

  return (
    <section id="work" className="relative bg-paper text-ink py-28 md:py-36 overflow-hidden">
      <div className="grain" />
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6 }}
          className="eyebrow text-crimson mb-4"
        >
          Selected Work
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="font-display font-medium text-3xl md:text-5xl max-w-2xl text-ink"
        >
          A few projects worth the scroll.
        </motion.h2>

        <div ref={containerRef} className="relative mt-8">
          {/* Scroll-drawn Zigzag SVG path with crawling snake dashed stroke */}
          {pathData && (
            <svg className="absolute inset-y-0 left-0 w-full h-full pointer-events-none z-0 overflow-visible hidden md:block">
              <defs>
                <mask id="scroll-mask">
                  <path
                    ref={maskPathRef}
                    d={pathData}
                    fill="none"
                    stroke="white"
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </mask>
              </defs>

              {/* Bold animated crawling snake path */}
              <path
                d={pathData}
                fill="none"
                stroke="var(--color-crimson)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
                mask="url(#scroll-mask)"
                style={{
                  strokeDasharray: '24, 18',
                  animation: 'slither 1.8s linear infinite',
                }}
              />

              {/* Subtle visual guide path under the active snake */}
              <path
                d={pathData}
                fill="none"
                stroke="var(--color-crimson)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="opacity-15"
              />
            </svg>
          )}

          {work.map((project, i) => (
            <WorkItem key={project.name} project={project} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
