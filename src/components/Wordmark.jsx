import { useRef } from 'react'

const word = (className) => (
  <svg viewBox="0 14 1000 188" aria-hidden="true" className={`block w-full overflow-visible ${className}`}>
    <text x="500" y="196" textAnchor="middle" textLength="984" lengthAdjust="spacingAndGlyphs" className="font-display text-[228px]">
      Lewa Salon
    </text>
  </svg>
)

/* The name in outline, lit from behind like the salon's ring lights. The light follows the cursor. */
export default function Wordmark() {
  const ref = useRef(null)

  const follow = (e) => {
    if (e.pointerType !== 'mouse') return
    const box = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--x', `${((e.clientX - box.left) / box.width) * 100}%`)
    ref.current.style.setProperty('--y', `${((e.clientY - box.top) / box.height) * 100}%`)
  }
  const rest = () => {
    ref.current.style.removeProperty('--x')
    ref.current.style.removeProperty('--y')
  }

  return (
    <div onPointerMove={follow} onPointerLeave={rest} className="overflow-hidden px-[clamp(0.75rem,3vw,3.5rem)] py-8 lg:py-10">
      <div ref={ref} className="wordmark relative">
        {word('wordmark-line')}
        {word('wordmark-glow absolute inset-0')}
      </div>
    </div>
  )
}
