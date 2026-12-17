import { useEffect, useState } from 'react'
import logo from '../assets/lewa-logo-white.webp'
import { salon } from '../content'

const links = [
  ['Services', '#services'],
  ['About', '#about'],
  ['Visit us', '#visit'],
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ${scrolled ? 'bg-ink' : 'bg-transparent'}`}
    >
      <div className="shell-x flex h-18 items-center justify-between gap-6">
        <a href="#top" className="shrink-0 py-2">
          <img src={logo} alt="Lewa Salon" width="400" height="218" className="h-10 w-auto sm:h-11" />
        </a>
        <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="py-3 text-shell/85 transition-colors hover:text-shell">
              {label}
            </a>
          ))}
        </nav>
        <a
          href={salon.tel}
          className="inline-flex min-h-11 items-center rounded-full border border-shell/40 bg-ink/70 px-5 font-semibold whitespace-nowrap transition-colors duration-300 hover:bg-shell hover:text-ink"
        >
          <span className="md:hidden">Call us</span>
          <span className="hidden md:inline">{salon.phone}</span>
        </a>
      </div>
    </header>
  )
}
