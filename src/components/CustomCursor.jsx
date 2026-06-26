import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [cursorText, setCursorText] = useState('')

  useEffect(() => {
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!isFinePointer) return

    const dot = dotRef.current
    const ring = ringRef.current

    const quickDotX = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3.out' })
    const quickDotY = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3.out' })
    const quickRingX = gsap.quickTo(ring, 'x', { duration: 0.35, ease: 'power3.out' })
    const quickRingY = gsap.quickTo(ring, 'y', { duration: 0.35, ease: 'power3.out' })

    function handleMove(e) {
      quickDotX(e.clientX)
      quickDotY(e.clientY)
      quickRingX(e.clientX)
      quickRingY(e.clientY)
    }

    function handleOver(e) {
      const target = e.target.closest('a, button, [data-cursor], [data-cursor-text]')
      if (target) {
        ring.classList.add('is-hovering')
        const text = target.getAttribute('data-cursor-text')
        if (text) {
          setCursorText(text)
          ring.classList.add('has-text')
          if (dot) dot.style.opacity = '0'
        }
      }
    }
    function handleOut(e) {
      const target = e.target.closest('a, button, [data-cursor], [data-cursor-text]')
      if (target) {
        ring.classList.remove('is-hovering')
        setCursorText('')
        ring.classList.remove('has-text')
        if (dot) dot.style.opacity = '1'
      }
    }

    window.addEventListener('mousemove', handleMove)
    document.addEventListener('mouseover', handleOver)
    document.addEventListener('mouseout', handleOut)

    return () => {
      window.removeEventListener('mousemove', handleMove)
      document.removeEventListener('mouseover', handleOver)
      document.removeEventListener('mouseout', handleOut)
    }
  }, [])

  return (
    <>
      <div 
        ref={ringRef} 
        className="cursor-ring hidden md:flex items-center justify-center text-[8px] font-mono font-bold tracking-[0.15em] text-paper uppercase pointer-events-none select-none"
      >
        {cursorText}
      </div>
      <div ref={dotRef} className="cursor-dot hidden md:block transition-opacity duration-200" />
    </>
  )
}
