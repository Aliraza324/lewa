import { mailto, services } from '../content'
import Photo from './Photo'
import Reveal from './Reveal'

export default function Services({ active, onPick }) {
  return (
    <section id="services" className="py-20 lg:py-32">
      <div className="shell-x">
        <Reveal>
          <h2 className="max-w-[16ch] text-[clamp(2.1rem,6vw,4rem)] leading-[1.06]">
            Seven services, one appointment away
          </h2>
        </Reveal>
        <Tiles />
        <Mirror active={active} onPick={onPick} />
      </div>
    </section>
  )
}

/* Phones and tablets: every service visible at once. */
function Tiles() {
  return (
    <ul className="mt-10 grid grid-cols-2 gap-x-3.5 gap-y-9 sm:gap-x-6 md:grid-cols-3 lg:hidden">
      {services.map((s, i) => (
        <li key={s.name} className={i === 0 ? 'col-span-2 md:col-span-3' : ''}>
          <Reveal>
            <div className={`arch bg-bark ${i === 0 ? 'aspect-square max-h-[30rem] w-full' : 'aspect-[3/4]'}`}>
              <Photo name={s.photo} alt={s.alt} position={s.position} sizes={i === 0 ? '100vw' : '(min-width: 768px) 33vw, 50vw'} />
            </div>
            <h3 className="mt-4 text-[1.375rem] leading-tight sm:text-2xl">{s.name}</h3>
            <p className="mt-1.5 leading-snug text-shell/75">{s.text}</p>
          </Reveal>
        </li>
      ))}
    </ul>
  )
}

/* Desktop: pick a service and the salon mirror shows it. */
function Mirror({ active, onPick }) {
  return (
    <div className="mt-16 hidden items-center gap-16 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,27rem)] xl:gap-28">
      <ul className="border-b border-shell/15">
        {services.map((s, i) => (
          <li key={s.name} className="border-t border-shell/15">
            <button
              type="button"
              aria-pressed={i === active}
              // Ignores the list scrolling under a still cursor, which would undo a footer pick.
              onMouseMove={(e) => (e.movementX || e.movementY) && onPick(i)}
              onFocus={() => onPick(i)}
              onClick={() => onPick(i)}
              className={`grid w-full cursor-pointer grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] items-center gap-6 py-4 text-left transition-colors duration-500 ${i === active ? 'text-shell' : 'text-shell/60'}`}
            >
              <span className="font-display text-[clamp(2.5rem,3.9vw,3.6rem)] leading-[1.15]">{s.name}</span>
              <span className="leading-snug text-balance">{s.text}</span>
            </button>
          </li>
        ))}
      </ul>

      <div>
        <div className="arch ring-lit relative aspect-[3/4.3] bg-bark">
          {services.map((s, i) => (
            <div
              key={s.name}
              aria-hidden={i !== active}
              className={`absolute inset-0 transition-[opacity,scale] duration-700 ease-soft ${i === active ? 'opacity-100' : 'scale-105 opacity-0'}`}
            >
              <Photo name={s.photo} alt={s.alt} position={s.position} sizes="27rem" />
            </div>
          ))}
        </div>
        <a
          href={mailto(`Appointment request: ${services[active].name}`)}
          className="mt-7 flex min-h-11 items-center justify-center font-semibold underline decoration-shell/40 underline-offset-8 transition-colors hover:decoration-shell"
        >
          Email us about {services[active].name.toLowerCase()}
        </a>
      </div>
    </div>
  )
}
