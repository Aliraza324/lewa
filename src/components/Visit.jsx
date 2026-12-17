import { mailto, salon } from '../content'
import Button from './Button'
import Photo from './Photo'
import Reveal from './Reveal'

const link = 'underline decoration-shell/40 underline-offset-6 transition-colors hover:decoration-shell'

function Row({ label, children }) {
  return (
    <div className="grid gap-x-6 gap-y-1 border-t border-shell/20 py-5 sm:grid-cols-[7rem_1fr]">
      <dt className="text-shell/75">{label}</dt>
      <dd className="text-lg leading-relaxed">{children}</dd>
    </div>
  )
}

export default function Visit() {
  return (
    <section id="visit" className="bg-umber">
      <div className="shell-x grid items-center gap-x-16 gap-y-14 py-20 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:py-32 xl:gap-x-28">
        <Reveal>
          <h2 className="text-[clamp(2.1rem,6vw,4rem)] leading-[1.06]">Visit us on Caroline Street</h2>
          <dl className="mt-10 border-b border-shell/20">
            <Row label="Address">
              <address className="not-italic">
                {salon.street}
                <br />
                {salon.area}
              </address>
              <a href={salon.map} target="_blank" rel="noreferrer" className={`inline-block py-2 text-base font-semibold ${link}`}>
                Get directions
              </a>
            </Row>
            <Row label="Phone">
              <a href={salon.tel} className={link}>
                {salon.phone}
              </a>
            </Row>
            <Row label="Email">
              <a href={mailto()} className={`break-words ${link}`}>
                {salon.email}
              </a>
            </Row>
            <Row label="Hours">
              {salon.days}
              <br />
              {salon.hours}
            </Row>
          </dl>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href={salon.tel}>Book an appointment</Button>
            <Button href={mailto()} look="outline">
              Book by email
            </Button>
          </div>
        </Reveal>
        <Reveal className="mx-auto w-full max-w-md lg:max-w-none">
          <div className="arch aspect-[3/4] bg-bark">
            <Photo
              name="interior"
              alt="Lewa’s salon floor with arched mirrors, ring lights, cream chairs and dark marble tiles"
              sizes="(min-width: 1024px) 40vw, 100vw"
              position="50% 60%"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
