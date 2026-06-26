import { useEffect, useState } from 'react'
import { nav } from '../data/content'

export default function Footer() {
  const [time, setTime] = useState('')

  useEffect(() => {
    function updateTime() {
      const now = new Date()
      // format to Lucknow time (IST)
      const options = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      }
      setTime(now.toLocaleTimeString('en-US', options))
    }
    updateTime()
    const timer = setInterval(updateTime, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <footer className="bg-ink text-paper/70 pt-20 pb-10 border-t border-white/5 relative overflow-hidden select-none">
      {/* Background large brand text watermark */}
      <div className="absolute right-[-5%] bottom-[-20%] text-[20vw] font-compressed leading-none opacity-[0.03] select-none text-white pointer-events-none">
        SAMRATEQ
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-16 border-b border-white/10">
          
          {/* Brand Intro Column */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <span className="font-display italic text-2xl md:text-3xl text-white font-medium">Samrateq</span>
            <p className="text-sm max-w-sm text-paper/50 leading-relaxed font-sans">
              Cinematic web experiences built in React, GSAP, and Framer Motion. Obsessed with speed, clean architecture, and motion that performs as good as it looks.
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="flex flex-col gap-4">
            <span className="font-mono text-[10px] tracking-widest text-crimson-bright uppercase font-semibold">[ Navigation ]</span>
            <div className="flex flex-col gap-2">
              {nav.map((item) => (
                <a 
                  key={item.href} 
                  href={item.href} 
                  data-cursor 
                  className="font-mono text-[11px] uppercase tracking-wider text-paper/60 hover:text-white transition-colors duration-300 w-fit"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Connect & Time Column */}
          <div className="flex flex-col gap-4">
            <span className="font-mono text-[10px] tracking-widest text-crimson-bright uppercase font-semibold">[ Lucknow, IN ]</span>
            <div className="flex flex-col gap-2 text-sm">
              <span className="font-mono text-xs text-white/95">
                Local Time: <span className="text-crimson-bright font-medium tabular-nums">{time}</span>
              </span>
              <span className="font-sans text-[13px] text-paper/50 mt-2">
                Available for freelance projects.
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <span className="font-mono text-[10px] tracking-wider text-paper/40 uppercase">
            © {new Date().getFullYear()} SAMRATEQ. All rights reserved.
          </span>
          <div className="flex items-center gap-6">
            <a 
              href="#top" 
              data-cursor 
              className="font-mono text-[10px] tracking-wider text-paper/40 hover:text-white transition-colors duration-300 uppercase flex items-center gap-1"
            >
              Back to top <span className="text-xs">↑</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
