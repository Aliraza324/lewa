import { useEffect, useRef, useState } from 'react'

export default function Reveal({ className = '', children }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        // Also counts anything already scrolled past, so jumping to an anchor never leaves gaps.
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          setSeen(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} data-seen={seen} className={`reveal ${className}`}>
      {children}
    </div>
  )
}
