import { useEffect, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { about } from '../data/content'
import { gsap, ScrollTrigger } from '../lib/gsapSetup'
import portraitImg from '../assets/about-workspace.png'
import workspaceImg from '../assets/about-workspace2.png'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.65, 0, 0.35, 1] } },
}

function ScrollRevealText({ text, className }) {
  const containerRef = useRef(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const words = el.querySelectorAll('.reveal-word')
    const tween = gsap.fromTo(
      words,
      { opacity: 0.15 },
      {
        opacity: 1,
        stagger: 0.05,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          end: 'bottom 65%',
          scrub: true,
        },
      }
    )

    return () => {
      if (tween.scrollTrigger) tween.scrollTrigger.kill()
      tween.kill()
    }
  }, [text])

  const words = text.split(' ')

  return (
    <span ref={containerRef} className={className}>
      {words.map((word, i) => (
        <span key={i} className="reveal-word inline-block mr-[0.25em] transition-colors duration-150">
          {word}
        </span>
      ))}
    </span>
  )
}

export default function About() {
  const containerRef = useRef(null)

  // Smooth scroll-linked parallax for side images on desktop
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  // Left image scrolls slightly slower/downwards, right image scrolls slightly faster/upwards
  const yLeft = useTransform(scrollYProgress, [0, 1], [-50, 50])
  const yRight = useTransform(scrollYProgress, [0, 1], [50, -50])

  return (
    <section 
      id="about" 
      ref={containerRef}
      className="relative bg-paper text-ink py-28 lg:py-44 overflow-hidden flex flex-col items-center justify-center"
    >
      {/* Editorial background grid print detail */}
      <div className="absolute inset-0 bg-[radial-gradient(var(--color-paper-dim)_1px,transparent_1px)] [background-size:16px_16px] opacity-35 pointer-events-none" />

      {/* DESKTOP DIAGONAL IMAGES (Absolute positioned, hidden on mobile) */}
      
      {/* Top-Right Image (Workspace) */}
      <motion.div 
        style={{ y: yRight }}
        drag
        dragConstraints={{ left: -150, right: 150, top: -150, bottom: 150 }}
        dragElastic={0.4}
        whileDrag={{ scale: 1.05, zIndex: 50 }}
        className="hidden lg:block absolute top-12 right-[6%] xl:right-[10%] w-[20%] max-w-[270px] aspect-[3/4.2] z-20 cursor-grab active:cursor-grabbing"
        data-cursor-text="DRAG"
      >
        <div className="animate-float-gentle w-full h-full relative group overflow-hidden rounded-xl border border-ink/10 shadow-2xl bg-white p-2.5 transition-all duration-500 hover:-rotate-1 hover:scale-[1.02] hover:shadow-crimson/10 hover:border-crimson/25">
          <div className="relative w-full h-full overflow-hidden rounded-lg">
            <img 
              src={workspaceImg} 
              alt="Creative Workspace Setup" 
              className="w-full h-full object-cover scale-102 group-hover:scale-100 transition-transform duration-700 ease-out pointer-events-none select-none"
            />
          </div>
          <div className="absolute bottom-4 left-4 font-mono text-[9px] text-paper bg-ink/85 px-2.5 py-1 rounded tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Workspace
          </div>
        </div>
      </motion.div>

      {/* Bottom-Left Image (Portrait) */}
      <motion.div 
        style={{ y: yLeft }}
        drag
        dragConstraints={{ left: -150, right: 150, top: -150, bottom: 150 }}
        dragElastic={0.4}
        whileDrag={{ scale: 1.05, zIndex: 50 }}
        className="hidden lg:block absolute bottom-12 left-[6%] xl:left-[10%] w-[20%] max-w-[270px] aspect-[3/4.2] z-20 cursor-grab active:cursor-grabbing"
        data-cursor-text="DRAG"
      >
        <div className="animate-float-slow w-full h-full relative group overflow-hidden rounded-xl border border-ink/10 shadow-2xl bg-white p-2.5 transition-all duration-500 hover:rotate-1 hover:scale-[1.02] hover:shadow-crimson/10 hover:border-crimson/25">
          <div className="relative w-full h-full overflow-hidden rounded-lg">
            <img 
              src={portraitImg} 
              alt="Samra Ateeque Portrait" 
              className="w-full h-full object-cover scale-102 group-hover:scale-100 transition-transform duration-700 ease-out pointer-events-none select-none"
            />
          </div>
          <div className="absolute bottom-4 left-4 font-mono text-[9px] text-paper bg-ink/85 px-2.5 py-1 rounded tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Samra Ateeque
          </div>
        </div>
      </motion.div>

      {/* MAIN CONTAINER FOR TEXT AND MOBILE GALLERY */}
      <div className="max-w-7xl w-full mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center">
        
        {/* CENTER CONTENT COLUMN */}
        <div className="w-full max-w-2xl flex flex-col items-center text-center px-0 md:px-4 animate-float-card">
          <motion.p
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.6 }}
            variants={fadeUp}
            className="eyebrow text-crimson mb-6 text-center"
          >
            {about.eyebrow}
          </motion.p>

          <h2 className="font-display font-medium text-3xl md:text-5xl leading-tight max-w-3xl text-ink text-center mb-8">
            <ScrollRevealText text={about.statement} />
          </h2>

          <p className="text-base md:text-lg leading-relaxed max-w-2xl text-ink/80 text-center mb-12">
            <ScrollRevealText text={about.body} />
          </p>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8 border-t border-b border-ink/10 py-8 w-full max-w-3xl">
            {about.stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="flex flex-col items-center text-center"
              >
                <span className="font-display text-3xl md:text-4xl font-medium text-crimson mb-1">{stat.value}</span>
                <span className="font-mono text-[8px] md:text-[9px] tracking-widest text-mute uppercase leading-normal">{stat.label}</span>
              </motion.div>
            ))}
          </div>

          {/* Tech Stack Badges */}
          <div className="mt-12 flex flex-col items-center w-full max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.6 }}
              className="eyebrow text-mute mb-6"
            >
              Core Stack
            </motion.p>
            <div className="flex flex-wrap justify-center gap-2 max-w-2xl">
              {about.stack.map((tech, i) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.8 }}
                  transition={{ duration: 0.5, delay: i * 0.04 }}
                  className="eyebrow border border-ink/10 bg-white/40 px-3.5 py-1.5 rounded-full text-ink/70 text-[9px] md:text-[10px] hover:border-crimson/30 hover:text-crimson transition-colors duration-300"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </div>
        </div>

        {/* MOBILE/TABLET IMAGE GALLERY (Shown below the text on smaller viewports) */}
        <div className="lg:hidden grid grid-cols-2 gap-5 md:gap-8 mt-16 w-full max-w-xl px-2">
          {/* Portrait Image (Mobile Left) */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            drag
            dragConstraints={{ left: -50, right: 50, top: -50, bottom: 50 }}
            dragElastic={0.4}
            whileDrag={{ scale: 1.05, zIndex: 50 }}
            className="relative group overflow-hidden rounded-xl border border-ink/10 shadow-xl bg-white p-2 aspect-[3/4] cursor-grab active:cursor-grabbing"
            data-cursor-text="DRAG"
          >
            <div className="animate-float-gentle w-full h-full relative overflow-hidden rounded-lg">
              <img 
                src={portraitImg} 
                alt="Samra Ateeque Portrait" 
                className="w-full h-full object-cover pointer-events-none select-none"
              />
            </div>
          </motion.div>

          {/* Workspace Image (Mobile Right) */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            drag
            dragConstraints={{ left: -50, right: 50, top: -50, bottom: 50 }}
            dragElastic={0.4}
            whileDrag={{ scale: 1.05, zIndex: 50 }}
            className="relative group overflow-hidden rounded-xl border border-ink/10 shadow-xl bg-white p-2 aspect-[3/4] cursor-grab active:cursor-grabbing"
            data-cursor-text="DRAG"
          >
            <div className="animate-float-slow w-full h-full relative overflow-hidden rounded-lg">
              <img 
                src={workspaceImg} 
                alt="Creative Workspace Setup" 
                className="w-full h-full object-cover pointer-events-none select-none"
              />
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  )
}
