import { motion } from 'framer-motion'
import portrait from '../assets/samra-portrait-transparent.png'

const titleContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.4,
    },
  },
}

const letterVariant = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.01, // instant typewriter reveal
    },
  },
}

function WordReveal({ text, delay = 0, className = "" }) {
  const words = text.split(" ")
  
  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
        delayChildren: delay,
      },
    },
  }
  
  const child = {
    hidden: { opacity: 0, y: 6 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: [0.215, 0.61, 0.355, 1] },
    },
  }

  return (
    <motion.span
      variants={container}
      initial="hidden"
      animate="visible"
      className={`inline-flex flex-wrap ${className}`}
    >
      {words.map((word, index) => (
        <motion.span key={index} variants={child} className="inline-block mr-[0.25em]">
          {word}
        </motion.span>
      ))}
    </motion.span>
  )
}

export default function Hero() {
  return (
    <section
      id="top"
      className="relative h-screen w-full text-paper overflow-hidden flex flex-col justify-between pt-28 pb-8 px-6 md:px-12 select-none"
      style={{
        background: 'radial-gradient(circle at 50% 50%, #8C141D 0%, var(--color-crimson-deep) 100%)',
      }}
    >
      <div className="grain" />

      {/* Layered Ambient Glows for Depth */}
      <div className="absolute top-[15%] left-[10%] w-[30vw] h-[30vw] rounded-full bg-crimson-bright/15 blur-[120px] pointer-events-none select-none" />
      <div className="absolute bottom-[20%] right-[15%] w-[35vw] h-[35vw] rounded-full bg-crimson/10 blur-[150px] pointer-events-none select-none" />

      {/* Top Labels */}
      <div className="relative w-full flex justify-between items-center z-40 select-none pt-4">
        <div className="animate-float-c1">
          <WordReveal
            text="Full-Stack Developer"
            delay={0.2}
            className="font-mono text-[9px] md:text-[10px] tracking-[0.25em] text-paper/60 uppercase"
          />
        </div>
        <div className="animate-float-c2">
          <a href="#about" className="group flex items-center gap-2 pointer-events-auto">
            <WordReveal
              text="Creative Portfolio"
              delay={0.3}
              className="font-mono text-[9px] md:text-[10px] tracking-[0.25em] text-paper/60 group-hover:text-white transition-colors uppercase"
            />
            <motion.span
              initial={{ opacity: 0, x: -4 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7, duration: 0.4 }}
              className="text-paper/60 group-hover:text-white transition-transform group-hover:translate-x-1 duration-300"
            >
              →
            </motion.span>
          </a>
        </div>
      </div>

      {/* Center 3D Layering Container */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-10">
        <div className="relative w-full max-w-7xl px-4 md:px-10 h-full flex items-center justify-center">
          
          {/* Layer 1: Background Text (Solid White) */}
          <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
            <motion.h1
              variants={titleContainer}
              initial="hidden"
              animate="visible"
              className="font-compressed text-[22vw] leading-none tracking-normal text-white uppercase select-none text-center flex justify-center items-center"
            >
              {"PORTFOLIO".split("").map((char, index) => (
                <motion.span key={index} variants={letterVariant} className="inline-block">
                  {char}
                </motion.span>
              ))}
            </motion.h1>
          </div>

          {/* Layer 2: Centered Portrait */}
          <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.4, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-[75%] sm:w-[50%] md:w-[350px] aspect-[3/4] max-h-[50vh] md:max-h-[62vh] overflow-hidden"
              style={{
                maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 75%, rgba(0,0,0,0) 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 75%, rgba(0,0,0,0) 100%)',
              }}
            >
              <img
                src={portrait}
                alt="Samra Ateeque, founder of Samrateq"
                className="w-full h-full object-cover object-center scale-[1.02]"
              />
            </motion.div>
          </div>

          {/* Layer 3: Foreground Text (Outlined Stroke) */}
          <div className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none">
            <motion.h1 
              variants={titleContainer}
              initial="hidden"
              animate="visible"
              className="font-compressed text-[22vw] leading-none tracking-normal uppercase select-none text-center flex justify-center items-center"
              style={{
                color: 'transparent',
                WebkitTextStroke: '1.2px rgba(255, 255, 255, 0.65)',
              }}
            >
              {"PORTFOLIO".split("").map((char, index) => (
                <motion.span key={index} variants={letterVariant} className="inline-block">
                  {char}
                </motion.span>
              ))}
            </motion.h1>
          </div>

        </div>
      </div>

      {/* Bottom Labels */}
      <div className="relative w-full flex justify-between items-end z-40 select-none pb-4">
        <div className="flex flex-col gap-1 items-start animate-float-c3">
          <WordReveal
            text="Lucknow, India"
            delay={0.5}
            className="font-mono text-[9px] tracking-widest text-crimson-bright/70 uppercase"
          />
          <WordReveal
            text="Samra Ateeque"
            delay={0.7}
            className="font-display italic text-sm md:text-base text-paper/90"
          />
        </div>
        <div className="flex flex-col gap-1 items-end animate-float-c4">
          <WordReveal
            text="Creative Code"
            delay={0.6}
            className="font-mono text-[9px] tracking-widest text-crimson-bright/70 uppercase justify-end"
          />
          <WordReveal
            text="samrateq.com"
            delay={0.8}
            className="font-mono text-[10px] md:text-xs text-paper/70 tracking-wide justify-end"
          />
        </div>
      </div>
    </section>
  )
}
