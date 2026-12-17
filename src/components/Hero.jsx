import { mailto, salon } from '../content'
import Button from './Button'

export default function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden lg:justify-center">
      <div className="hero-photo absolute inset-x-0 top-0 -z-10 h-[78svh] lg:left-auto lg:h-full lg:w-[62vw] 2xl:w-[54vw]">
        <img
          src="/hero-1080.webp"
          srcSet="/hero-720.webp 720w, /hero-1080.webp 1080w, /hero-1440.webp 1440w"
          sizes="(min-width: 1536px) 54vw, (min-width: 1024px) 62vw, 100vw"
          alt="Client with long, glossy curls resting her hand against her hair inside Lewa Salon"
          width="1440"
          height="1440"
          fetchPriority="high"
          className="h-full w-full object-cover object-[38%_20%]"
        />
      </div>

      <div className="hero-copy shell-x pt-[46svh] pb-10 lg:pt-28 lg:pb-16">
        <h1 className="rise max-w-[11ch] text-[clamp(2.6rem,12.2vw,4.5rem)] leading-[1.02] tracking-[-0.015em] lg:text-[clamp(4.25rem,6.6vw,6.5rem)]">
          Hair, nails and grooming under one roof
        </h1>
        <p className="rise mt-5 max-w-[34ch] text-lg leading-relaxed text-shell/85 lg:mt-8 lg:text-xl" style={{ '--d': '120ms' }}>
          A premium all-in-one salon in the heart of Birmingham’s Jewellery Quarter.
        </p>
        <div className="rise mt-7 flex flex-col gap-3 sm:flex-row lg:mt-10" style={{ '--d': '220ms' }}>
          <Button href={salon.tel}>Book an appointment</Button>
          <Button href={mailto()} look="outline">
            Book by email
          </Button>
        </div>
        <p className="rise mt-6 text-shell/75" style={{ '--d': '320ms' }}>
          {salon.days}, <span className="whitespace-nowrap">{salon.hours}</span>
        </p>
      </div>
    </section>
  )
}
