import { useEffect, useState } from 'react'
import { mailto, salon } from '../content'

/* Phones only: keeps booking in thumb reach between the hero and the visit section. */
export default function BookingBar() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('top')
    const visit = document.getElementById('visit')
    const update = () =>
      setVisible(
        hero.getBoundingClientRect().bottom < window.innerHeight * 0.4 &&
          visit.getBoundingClientRect().top > window.innerHeight * 0.7,
      )
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <div
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 flex gap-2.5 bg-ink px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-500 ease-soft md:hidden ${visible ? '' : 'translate-y-full'}`}
    >
      <a href={salon.tel} className="flex min-h-12 flex-1 items-center justify-center rounded-full bg-shell px-3 font-semibold text-ink">
        Book an appointment
      </a>
      <a href={mailto()} className="flex min-h-12 items-center justify-center rounded-full border border-shell/40 px-5 font-semibold">
        Email
      </a>
    </div>
  )
}
