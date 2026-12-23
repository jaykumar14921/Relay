import { useEffect, useId, useRef } from 'react'

// Furthest the eyes can travel from rest, in viewBox units
const REACH_X = 14
const REACH_Y = 12
// Cursor distance (px) at which the eyes reach their limit
const FULL_LOOK = 220

export default function Mascot({ className = '' }: { className?: string }) {
  const svg = useRef<SVGSVGElement>(null)
  const eyes = useRef<SVGGElement>(null)
  const id = useId()

  useEffect(() => {
    let frame = 0
    let x = 0
    let y = 0

    const look = () => {
      frame = 0
      if (!svg.current || !eyes.current) return
      const box = svg.current.getBoundingClientRect()
      const dx = x - (box.left + box.width / 2)
      const dy = y - (box.top + box.height / 2)
      const distance = Math.hypot(dx, dy) || 1
      const pull = Math.min(distance / FULL_LOOK, 1) / distance
      eyes.current.style.transform = `translate(${dx * pull * REACH_X}px, ${dy * pull * REACH_Y}px)`
    }
    const move = (event: PointerEvent) => {
      x = event.clientX
      y = event.clientY
      frame ||= requestAnimationFrame(look)
    }
    const rest = () => {
      cancelAnimationFrame(frame)
      frame = 0
      if (eyes.current) eyes.current.style.transform = ''
    }

    window.addEventListener('pointermove', move)
    window.addEventListener('pointerdown', move)
    document.documentElement.addEventListener('pointerleave', rest)
    return () => {
      rest()
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', move)
      document.documentElement.removeEventListener('pointerleave', rest)
    }
  }, [])

  return (
    <svg ref={svg} viewBox="-10 -10 140 140" aria-hidden="true" className={`shrink-0 ${className}`}>
      <defs>
        <radialGradient id={`${id}body`} cx="50%" cy="55%" r="52%">
          <stop offset="0" stopColor="#1886ff" />
          <stop offset=".55" stopColor="#2b90ff" />
          <stop offset="1" stopColor="#72b2ff" />
        </radialGradient>
        <linearGradient id={`${id}halo`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#ffe9b8" />
          <stop offset=".55" stopColor="#f3d3ec" />
          <stop offset="1" stopColor="#cfd8ff" />
        </linearGradient>
        <filter id={`${id}blur`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>
      <circle cx="60" cy="60" r="63" fill={`url(#${id}halo)`} filter={`url(#${id}blur)`} className="opacity-80 dark:hidden" />
      <circle cx="60" cy="60" r="60" fill={`url(#${id}body)`} />
      <g ref={eyes} fill="#fff" style={{ transition: 'transform 120ms ease-out' }}>
        <rect x="35" y="22" width="15" height="30" rx="7.5" />
        <rect x="70.5" y="22" width="15" height="30" rx="7.5" />
      </g>
    </svg>
  )
}
