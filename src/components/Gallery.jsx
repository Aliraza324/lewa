import Film from './Film'
import Photo from './Photo'
import Reveal from './Reveal'

const shots = [
  ['straight', 'Client with long, straight dark hair seated in the salon', 'col-span-2 aspect-[3/2] lg:col-span-5', '50% 40%'],
  ['waves', 'Client in blue with long, loose dark waves', 'aspect-[3/4] lg:col-span-3', '50% 25%'],
  ['curls', 'Client in black with long, defined curls', 'aspect-[3/4] lg:col-span-3', '50% 50%'],
  ['locs', 'Client having locs clipped and styled', 'col-span-2 aspect-[3/2] lg:col-span-5', '15% 50%'],
]

export default function Gallery() {
  return (
    <section aria-labelledby="inside" className="py-20 lg:py-32">
      <div className="shell-x">
        <Reveal>
          <h2 id="inside" className="text-[clamp(2.1rem,6vw,4rem)] leading-[1.06]">
            Inside Lewa
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-3.5 sm:gap-5 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <Reveal className="mx-auto aspect-[9/16] w-full max-w-sm lg:max-w-none">
            <Film />
          </Reveal>
          <div className="mt-6 grid grid-cols-2 gap-3.5 sm:gap-5 lg:mt-0 lg:grid-cols-8 lg:grid-rows-2">
            {shots.map(([name, alt, shape, position]) => (
              <Reveal key={name} className={`relative overflow-hidden bg-bark lg:aspect-auto ${shape}`}>
                <div className="absolute inset-0">
                  <Photo name={name} alt={alt} position={position} sizes="(min-width: 1024px) 40vw, 100vw" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
