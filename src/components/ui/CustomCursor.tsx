'use client'

import { useEffect, useRef } from 'react'

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Only on desktop
    if (window.matchMedia('(pointer: coarse)').matches) return

    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    let mouseX = 0
    let mouseY = 0
    let ringX = 0
    let ringY = 0
    let raf: number

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      dot.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`
    }

    const animate = () => {
      ringX += (mouseX - ringX) * 0.12
      ringY += (mouseY - ringY) * 0.12
      ring.style.transform = `translate(${ringX - 16}px, ${ringY - 16}px)`
      raf = requestAnimationFrame(animate)
    }

    const onEnterLink = () => {
      dot.style.opacity = '0'
      ring.style.transform += ' scale(1.8)'
      ring.style.borderColor = 'rgba(34, 211, 238, 0.8)'
    }

    const onLeaveLink = () => {
      dot.style.opacity = '1'
      ring.style.borderColor = 'rgba(34, 211, 238, 0.4)'
    }

    window.addEventListener('mousemove', onMove)
    raf = requestAnimationFrame(animate)

    // Hover on interactive elements
    const links = document.querySelectorAll('a, button, [role="button"]')
    links.forEach((el) => {
      el.addEventListener('mouseenter', onEnterLink)
      el.addEventListener('mouseleave', onLeaveLink)
    })

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
      links.forEach((el) => {
        el.removeEventListener('mouseenter', onEnterLink)
        el.removeEventListener('mouseleave', onLeaveLink)
      })
    }
  }, [])

  return (
    <>
      <div
        ref={dotRef}
        className="custom-cursor w-2 h-2 rounded-full bg-cyan-400"
        style={{ transition: 'opacity 0.2s ease' }}
        aria-hidden="true"
      />
      <div
        ref={ringRef}
        className="custom-cursor w-8 h-8 rounded-full border border-cyan-400/40"
        style={{ transition: 'border-color 0.2s ease' }}
        aria-hidden="true"
      />
    </>
  )
}
