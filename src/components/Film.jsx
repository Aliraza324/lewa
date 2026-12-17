import { useEffect, useRef, useState } from 'react'
import film from '../assets/inside-lewa.mp4'
import poster from '../assets/inside-lewa.webp'

/* Silent loop that downloads only when scrolled to, and stays paused if the visitor pauses it. */
export default function Film() {
  const ref = useRef(null)
  const stopped = useRef(false)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = ref.current
    stopped.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause()
        else if (!stopped.current) video.play().catch(() => {})
      },
      { threshold: 0.25 },
    )
    io.observe(video)
    return () => io.disconnect()
  }, [])

  const toggle = () => {
    const video = ref.current
    stopped.current = !video.paused
    if (video.paused) video.play().catch(() => {})
    else video.pause()
  }

  return (
    <div className="relative h-full">
      <div className="arch ring-lit h-full bg-bark">
        <video
          ref={ref}
          src={film}
          poster={poster}
          muted
          loop
          playsInline
          preload="none"
          aria-label="Silent film of stylists, nail technicians and barbers at work inside Lewa"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          className="h-full w-full object-cover"
        />
      </div>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? 'Pause film' : 'Play film'}
        className="absolute right-4 bottom-4 grid size-12 cursor-pointer place-items-center rounded-full bg-ink/80 text-shell transition-colors hover:bg-ink"
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
          {playing ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 5l11 7-11 7z" />}
        </svg>
      </button>
    </div>
  )
}
