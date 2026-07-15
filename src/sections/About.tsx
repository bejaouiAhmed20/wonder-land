import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'

export default function About() {
  return (
    <section id="a-propos" className="container-px py-24 md:py-36 scroll-mt-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-14 md:gap-20 items-center">
        <Reveal>
          <SectionHeading
            eyebrow="À propos"
            title="Une matière brute, une lumière franche."
          />
          <div className="mt-7 flex flex-col gap-5 max-w-lg">
            <p className="font-body text-base text-text-secondary leading-relaxed">
              Né du désir d'un lieu sans artifice, wonder_land habille le quotidien
              d'une élégance minérale. Béton ciré, bois brut et lumière naturelle
              composent un décor pensé pour durer, loin des tendances éphémères.
            </p>
            <p className="font-body text-base text-text-secondary leading-relaxed">
              En cuisine, une équipe passionnée travaille des produits de saison
              avec exigence : cafés de spécialité torréfiés en petite quantité,
              pâtisseries maison, plats généreux préparés chaque jour.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
            {[
              { value: '2019', label: 'Ouverture' },
              { value: '100%', label: 'Fait maison' },
              { value: '7j/7', label: 'Ouvert' },
            ].map((stat) => (
              <div key={stat.label} className="border-t border-border pt-4">
                <p className="font-display text-2xl text-text-primary">{stat.value}</p>
                <p className="font-body text-xs text-text-muted mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
            <img
              src="https://images.unsplash.com/photo-1521017432531-fbd92d768814?q=80&w=1000&auto=format&fit=crop"
              alt="Barista de wonder_land préparant un café de spécialité au comptoir"
              loading="lazy"
              className="w-full h-full object-cover grayscale-[25%] hover:grayscale-0 transition-[filter] duration-700"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
