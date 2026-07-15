import { Link } from 'react-router-dom'
import { Phone, MapPin, Mail } from 'lucide-react'
import { SITE, CONTACT, HOURS } from '../constants/constants'
import { FOOTER_LINKS } from '../constants/navigation'
import Logo from './Logo'
import SocialIcons from './SocialIcons'
import IconLink from './IconLink'

export default function Footer() {
  return (
    <footer className="border-t border-border bg-bg">
      <div className="container-px py-16 md:py-24 grid grid-cols-1 md:grid-cols-[1.3fr_1fr_1fr] gap-12 md:gap-8">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs font-body text-sm text-text-secondary leading-relaxed">
            {SITE.shortDescription}
          </p>
          <SocialIcons className="mt-7" />
        </div>

        <div>
          <p className="font-body text-xs tracking-[0.24em] uppercase text-text-muted mb-5">Navigation</p>
          <ul className="flex flex-col gap-3">
            {FOOTER_LINKS.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.href}
                  className="font-body text-sm text-text-secondary hover:text-text-primary transition-colors duration-300"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-body text-xs tracking-[0.24em] uppercase text-text-muted mb-5">Contact</p>
          <div className="flex flex-col gap-4">
            <IconLink href={CONTACT.phoneHref} icon={<Phone size={15} strokeWidth={1.5} />}>
              {CONTACT.phoneDisplay}
            </IconLink>
            <IconLink href={CONTACT.emailHref} icon={<Mail size={15} strokeWidth={1.5} />}>
              {CONTACT.email}
            </IconLink>
            <IconLink href={CONTACT.mapsHref} target="_blank" rel="noreferrer noopener" icon={<MapPin size={15} strokeWidth={1.5} />}>
              {CONTACT.address}
            </IconLink>
          </div>
        </div>
      </div>

      <div className="container-px py-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="font-body text-xs text-text-muted">
          © {new Date().getFullYear()} {SITE.name}. Tous droits réservés.
        </p>
        <p className="font-body text-xs text-text-muted">
          {HOURS[0].day} · {HOURS[0].time}
        </p>
      </div>
    </footer>
  )
}
