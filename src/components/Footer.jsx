import logo from '../assets/lewa-logo-white.webp'
import { mailto, salon, services } from '../content'
import Wordmark from './Wordmark'

const pages = [
  ['Services', '#services'],
  ['About', '#about'],
  ['Inside Lewa', '#inside'],
  ['Visit us', '#visit'],
]

const icons = {
  pin: 'M12 21s7-6.1 7-11.5A7 7 0 0 0 5 9.5C5 14.9 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  phone:
    'M6.6 3.5 9.4 4l1.3 4-1.9 1.5a12.5 12.5 0 0 0 5.7 5.7l1.5-1.9 4 1.3.5 2.8c.1 1.4-1 2.6-2.4 2.6C10.600 20 4 13.400 4 5.900c0-1.400 1.200-2.500 2.600-2.400Z',
  mail: 'M3.500 6.500h17v11h-17zM4 7l8 6 8-6',
  clock: 'M12 20.500a8.500 8.500 0 1 0 0-17 8.500 8.500 0 0 0 0 17ZM12 7.500V12l3 2',
  instagram:
    'M8 3.500h8A4.500 4.500 0 0 1 20.500 8v8a4.500 4.500 0 0 1-4.500 4.500H8A4.500 4.500 0 0 1 3.500 16V8A4.500 4.500 0 0 1 8 3.500ZM12 15.500a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7ZM16.800 7.200h.01',
  out: 'M7 17 17 7M9 7h8v8',
  up: 'M12 19V5M6 11l6-6 6 6',
}

function Icon({ name, className = 'size-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path d={icons[name]} />
    </svg>
  )
}

const strip = [
  ['Instagram', 'instagram', salon.instagram, true],
  ['Call', 'phone', salon.tel],
  ['Email', 'mail', mailto()],
  ['Directions', 'pin', salon.map, true],
]

const newTab = { target: '_blank', rel: 'noreferrer' }
const quiet = 'inline-flex min-h-10 items-center text-shell/75 transition-colors hover:text-shell'

function Detail({ icon, label, children }) {
  return (
    <li className="flex items-start gap-3.5">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-shell/15 bg-bark text-sand">
        <Icon name={icon} />
      </span>
      <span className="min-w-0 leading-snug">
        <span className="block text-sm text-shell/70">{label}</span>
        <span className="mt-0.5 block font-semibold break-words">{children}</span>
      </span>
    </li>
  )
}

export default function Footer({ onPickService }) {
  return (
    <footer className="footer-glow">
      <div className="shell-x grid grid-cols-2 gap-x-6 gap-y-12 py-16 md:grid-cols-[1.2fr_1fr] lg:grid-cols-[1.7fr_1fr_1fr_1.4fr] lg:gap-x-12 lg:py-24">
        <div className="col-span-2 md:col-span-1">
          <img src={logo} alt="Lewa Salon" width="400" height="218" loading="lazy" className="h-16 w-auto" />
          <p className="mt-6 max-w-[36ch] leading-relaxed text-shell/80">
            A premium all-in-one salon for hair, nails and grooming in Birmingham’s Jewellery Quarter.
          </p>
          <p className="mt-5 max-w-[36ch] leading-relaxed text-shell/80">
            Ready for a new look?{' '}
            <a href={salon.tel} className="font-semibold text-shell underline decoration-sand/60 underline-offset-4 transition-colors hover:decoration-sand">
              Book an appointment
            </a>
          </p>
        </div>

        <nav aria-labelledby="footer-services" className="md:row-start-2 lg:row-start-auto">
          <h2 id="footer-services" className="text-xl text-sand">
            Services
          </h2>
          <ul className="mt-3">
            {services.map((s, i) => (
              <li key={s.name}>
                <a href="#services" onClick={() => onPickService(i)} className={quiet}>
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-explore" className="md:row-start-2 lg:row-start-auto">
          <h2 id="footer-explore" className="text-xl text-sand">
            Explore
          </h2>
          <ul className="mt-3">
            {pages.map(([label, href]) => (
              <li key={href}>
                <a href={href} className={quiet}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-span-2 md:col-span-1">
          <h2 className="text-xl text-sand">Contact</h2>
          <ul className="mt-5 space-y-5">
            <Detail icon="pin" label="Address">
              {salon.street}
              <br />
              {salon.area}
            </Detail>
            <Detail icon="phone" label="Phone">
              <a href={salon.tel}>{salon.phone}</a>
            </Detail>
            <Detail icon="mail" label="Email">
              <a href={mailto()}>{salon.email}</a>
            </Detail>
            <Detail icon="clock" label="Hours">
              {salon.days}
              <br />
              {salon.hours}
            </Detail>
          </ul>
        </div>
      </div>

      <div className="border-y border-shell/15">
        <ul className="mx-auto grid max-w-[84rem] grid-cols-2 gap-px bg-shell/15 lg:grid-cols-4 2xl:border-x 2xl:border-shell/15">
          {strip.map(([label, icon, href, external]) => (
            <li key={label} className="bg-ink">
              <a
                href={href}
                {...(external && newTab)}
                className="group flex min-h-16 items-center gap-3 px-4 font-semibold transition-colors duration-300 hover:bg-umber sm:px-6"
              >
                <Icon name={icon} />
                {label}
                <Icon
                  name="out"
                  className="ml-auto size-4 text-shell/70 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <Wordmark />

      <div className="border-t border-shell/15">
        <div className="shell-x flex items-center justify-between gap-6 py-6">
          <p className="max-w-[80ch] text-[0.9375rem] leading-relaxed text-shell/80">
            <strong className="font-semibold text-shell">This is a concept demo.</strong> It is a design proposal, not
            the official Lewa Salon website. The logo, photos and film belong to Lewa Salon.
          </p>
          <a
            href="#top"
            aria-label="Back to top"
            className="grid size-12 shrink-0 place-items-center rounded-full bg-shell text-ink transition-colors duration-300 hover:bg-sand"
          >
            <Icon name="up" />
          </a>
        </div>
      </div>
    </footer>
  )
}
