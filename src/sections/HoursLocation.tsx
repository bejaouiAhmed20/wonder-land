import { Clock, MapPin, Phone, Navigation } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import IconLink from '../components/IconLink'
import { HOURS, CONTACT } from '../constants/constants'

export default function HoursLocation() {
  return (
    <section id="localisation" className="container-px py-24 md:py-36 scroll-mt-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-14 md:gap-20">
        <Reveal>
          <SectionHeading eyebrow="Horaires & Localisation" title="Venez comme vous êtes" />

          <div className="mt-10">
            <div className="flex items-center gap-3 mb-5">
              <Clock size={17} strokeWidth={1.5} className="text-accent" />
              <p className="font-body text-xs tracking-[0.2em] uppercase text-text-muted">Horaires d'ouverture</p>
            </div>
            <ul className="flex flex-col gap-3 max-w-sm">
              {HOURS.map((h) => (
                <li key={h.day} className="flex items-center justify-between border-b border-border pb-3">
                  <span className="font-body text-sm text-text-secondary">{h.day}</span>
                  <span className="font-body text-sm text-text-primary">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 flex flex-col gap-4">
            <IconLink href={CONTACT.mapsHref} target="_blank" rel="noreferrer noopener" icon={<MapPin size={15} strokeWidth={1.5} />}>
              {CONTACT.address}
            </IconLink>
            <IconLink href={CONTACT.phoneHref} icon={<Phone size={15} strokeWidth={1.5} />}>
              {CONTACT.phoneDisplay}
            </IconLink>
            <IconLink href={CONTACT.mapsHref} target="_blank" rel="noreferrer noopener" icon={<Navigation size={15} strokeWidth={1.5} />}>
              Itinéraire vers wonder_land
            </IconLink>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="relative aspect-[4/5] md:aspect-auto md:h-full min-h-[380px] overflow-hidden rounded-sm border border-border">
            <iframe
              title="Carte de localisation de wonder_land"
              src={CONTACT.mapsEmbedSrc}
              loading="lazy"
              className="w-full h-full grayscale contrast-125 invert-0 opacity-90"
              style={{ filter: 'grayscale(1) invert(0.9) contrast(0.85)' }}
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
