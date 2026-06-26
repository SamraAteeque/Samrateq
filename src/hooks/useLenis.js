import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from '../lib/gsapSetup'

// Initialises Lenis smooth scroll and syncs it with GSAP's ticker so
// ScrollTrigger-based animations stay perfectly in step with the scroll.
export default function useLenis() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
    })

    // Sync ScrollTrigger with scroll events
    lenis.on('scroll', ScrollTrigger.update)

    // Drive Lenis updates using GSAP's ticker for absolute synchronization
    const updatePhysics = (time) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(updatePhysics)

    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(updatePhysics)
      lenis.destroy()
    }
  }, [])
}
