import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'

const MOMENTS = [
  {
    title: 'Le matin',
    text: "Café filtre, viennoiseries chaudes et lumière rasante — le meilleur moment pour s'installer près des baies vitrées.",
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: "L'après-midi",
    text: 'Un rythme plus lent, propice au travail ou à la lecture, entre deux tasses de cappuccino noir.',
    image: 'https://images.unsplash.com/photo-1453614512568-c4024d13c247?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'Le soir',
    text: 'La salle se tamise, les cocktails sans alcool remplacent les cafés — wonder_land change de visage.',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=800&auto=format&fit=crop',
  },
]

export default function Ambiance() {
  return (
    <section className="container-px py-24 md:py-36 bg-bg-alt">
      <Reveal>
        <SectionHeading
          eyebrow="Expérience"
          title="Trois visages, une même adresse"
          description="wonder_land se vit différemment selon l'heure — un même décor, une ambiance qui se transforme."
        />
      </Reveal>

      <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
        {MOMENTS.map((moment, i) => (
          <Reveal key={moment.title} delay={i * 120}>
            <div className="group">
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm">
                <img
                  src={moment.image}
                  alt={`Ambiance de wonder_land ${moment.title.toLowerCase()}`}
                  loading="lazy"
                  className="w-full h-full object-cover grayscale-[30%] transition-transform duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent" />
                <p className="absolute bottom-5 left-5 font-display text-2xl text-text-primary">
                  {moment.title}
                </p>
              </div>
              <p className="mt-4 font-body text-sm text-text-secondary leading-relaxed">{moment.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
