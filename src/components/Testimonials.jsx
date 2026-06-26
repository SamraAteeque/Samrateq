import { motion } from 'framer-motion'
import { testimonials } from '../data/content'

export default function Testimonials() {
  return (
    <section className="relative bg-paper text-ink py-24 md:py-32 overflow-hidden border-t border-ink/5">
      <div className="grain" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Testimonials Moving Marquee */}
        <div className="w-full overflow-hidden relative">
          <div className="mb-12 flex flex-col items-center text-center">
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.6 }}
              className="eyebrow text-crimson mb-4 text-center"
            >
              Client Love
            </motion.p>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display font-medium text-3xl md:text-4xl text-ink text-center max-w-2xl"
            >
              What founders say about Samrateq
            </motion.h3>
          </div>

          <div className="w-full overflow-hidden relative py-4">
            {/* Soft fade gradients on sides for editorial blend */}
            <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-paper to-transparent z-20 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-paper to-transparent z-20 pointer-events-none" />

            <div className="flex marquee-track gap-8 w-max">
              {/* First set */}
              {testimonials.map((t, i) => (
                <div
                  key={i}
                  className="w-[300px] md:w-[400px] flex-shrink-0 bg-white/40 border border-ink/10 rounded-2xl p-6 md:p-8 backdrop-blur-sm hover:border-crimson/20 transition-colors duration-300"
                >
                  <p className="text-sm md:text-base italic mb-6 text-ink/80 leading-relaxed">"{t.quote}"</p>
                  <div>
                    <h4 className="font-display font-medium text-sm md:text-base text-ink">{t.name}</h4>
                    <p className="font-mono text-[9px] md:text-[10px] text-mute uppercase tracking-wider mt-1">{t.role}</p>
                  </div>
                </div>
              ))}
              {/* Duplicated set for seamless marquee loop */}
              {testimonials.map((t, i) => (
                <div
                  key={`dup-${i}`}
                  className="w-[300px] md:w-[400px] flex-shrink-0 bg-white/40 border border-ink/10 rounded-2xl p-6 md:p-8 backdrop-blur-sm hover:border-crimson/20 transition-colors duration-300"
                >
                  <p className="text-sm md:text-base italic mb-6 text-ink/80 leading-relaxed">"{t.quote}"</p>
                  <div>
                    <h4 className="font-display font-medium text-sm md:text-base text-ink">{t.name}</h4>
                    <p className="font-mono text-[9px] md:text-[10px] text-mute uppercase tracking-wider mt-1">{t.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
