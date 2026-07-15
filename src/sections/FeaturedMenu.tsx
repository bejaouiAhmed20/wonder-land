import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import MenuLabelBadge from '../components/MenuLabelBadge'
import { MENU_CATEGORIES } from '../data/menuData'

const FEATURED_IDS = ['plat-1', 'piz-2', 'des-1', 'caf-3']

const FEATURED = FEATURED_IDS.map((id) =>
  MENU_CATEGORIES.flatMap((c) => c.items).find((item) => item.id === id)
).filter(Boolean)

export default function FeaturedMenu() {
  return (
    <section className="container-px py-24 md:py-36 bg-bg-alt">
      <Reveal>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <SectionHeading
            eyebrow="Sélection"
            title="Quelques signatures de la maison"
            description="Un aperçu de notre carte — des plats pensés pour être partagés, du petit-déjeuner jusqu'au dessert."
          />
          <Link
            to="/menu"
            className="group hidden sm:inline-flex items-center gap-2 font-body text-sm text-text-primary shrink-0 pb-1"
          >
            Voir le menu complet
            <ArrowUpRight size={16} strokeWidth={1.5} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>
      </Reveal>

      <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
        {FEATURED.map((item, i) => (
          <Reveal key={item!.id} delay={i * 100}>
            <article className="group">
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-surface">
                <img
                  src={item!.image}
                  alt={item!.name}
                  loading="lazy"
                  className="w-full h-full object-cover grayscale-[30%] transition-transform duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
                />
                {item!.labels?.[0] && (
                  <div className="absolute top-3 left-3">
                    <MenuLabelBadge label={item!.labels[0]} />
                  </div>
                )}
              </div>
              <div className="mt-4 flex items-start justify-between gap-3">
                <h3 className="font-display text-lg text-text-primary leading-snug">{item!.name}</h3>
                <span className="font-body text-sm text-accent whitespace-nowrap pt-1">{item!.price} DT</span>
              </div>
              <p className="mt-1.5 font-body text-sm text-text-secondary leading-relaxed">{item!.description}</p>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal delay={400}>
        <Link
          to="/menu"
          className="mt-12 sm:hidden inline-flex items-center gap-2 font-body text-sm text-text-primary"
        >
          Voir le menu complet
          <ArrowUpRight size={16} strokeWidth={1.5} />
        </Link>
      </Reveal>
    </section>
  )
}
