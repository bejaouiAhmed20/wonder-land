import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'

const GALLERY = [
  {
    src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=900&auto=format&fit=crop',
    alt: 'Salle principale de wonder_land, tables en bois et lumière naturelle',
    span: 'md:col-span-2 md:row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=700&auto=format&fit=crop',
    alt: 'Café latte art servi sur une table en marbre noir',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1466637574441-749b8f19452f?q=80&w=700&auto=format&fit=crop',
    alt: 'Comptoir de wonder_land avec machine à espresso',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=700&auto=format&fit=crop',
    alt: 'Assiette de pâtisserie maison présentée avec soin',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=700&auto=format&fit=crop',
    alt: "Détail d'une table dressée dans la salle de wonder_land",
    span: '',
  },
]

export default function Gallery() {
  return (
    <section id="galerie" className="container-px py-24 md:py-36 scroll-mt-24">
      <Reveal>
        <SectionHeading
          eyebrow="Galerie"
          title="L'atmosphère wonder_land"
          description="Un lieu pensé comme un cocon minéral — lumière du jour, matières nobles et détails silencieux."
          align="center"
        />
      </Reveal>

      <div className="mt-14 grid grid-cols-2 md:grid-cols-4 auto-rows-[160px] md:auto-rows-[180px] gap-3 md:gap-4">
        {GALLERY.map((img, i) => (
          <Reveal key={img.src} delay={i * 80} className={`${img.span} overflow-hidden rounded-sm`}>
            <div className="w-full h-full overflow-hidden rounded-sm group">
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover grayscale-[30%] transition-transform duration-700 ease-out group-hover:scale-110 group-hover:grayscale-0"
              />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
