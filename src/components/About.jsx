import Photo from './Photo'
import Reveal from './Reveal'

const points = [
  ['All in one space', 'Hair, nails and barbering in a single visit, without moving from place to place.'],
  ['Personal to you', 'Every result is tailored to your own style and needs.'],
  ['Healthy hair first', 'Every style begins with proper care.'],
]

export default function About() {
  return (
    <section id="about" className="overflow-hidden bg-shell text-ink">
      <div className="shell-x grid items-end gap-x-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className="pt-20 lg:py-32">
          <Reveal>
            <h2 className="max-w-[15ch] text-[clamp(2.1rem,6vw,4rem)] leading-[1.06] text-umber">
              Beauty is more than a service. It’s an experience.
            </h2>
            <p className="mt-7 max-w-[52ch] text-lg leading-relaxed lg:text-xl lg:leading-relaxed">
              From the moment you walk through the door, Lewa is designed to make you feel confident, cared for and
              effortlessly stylish. Come in to keep your look fresh, or change it completely.
            </p>
          </Reveal>
          <Reveal>
            <dl className="mt-12 max-w-2xl border-b border-umber/25">
              {points.map(([title, text]) => (
                <div key={title} className="grid gap-x-8 gap-y-1 border-t border-umber/25 py-5 sm:grid-cols-[13rem_1fr]">
                  <dt className="font-display text-xl text-umber">{title}</dt>
                  <dd className="leading-relaxed">{text}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
        <div className="mx-auto mt-10 aspect-[4/5] w-full max-w-md self-end lg:mt-0 lg:max-w-none">
          <Photo
            name="team"
            alt="Two women in matching brown waistcoats and cream trousers, arms folded"
            sizes="(min-width: 1024px) 40vw, 100vw"
            position="50% 100%"
            className="mix-blend-multiply"
          />
        </div>
      </div>
    </section>
  )
}
