import { Link } from 'react-router-dom'
import { X } from 'lucide-react'
import { NAV_ITEMS } from '../constants/navigation'
import { CONTACT } from '../constants/constants'
import SocialIcons from './SocialIcons'

type MobileMenuProps = {
  open: boolean
  onClose: () => void
}

export default function MobileMenu({ open, onClose }: MobileMenuProps) {
  return (
    <div
      className={`fixed inset-0 z-50 md:hidden transition-all duration-500 ease-out ${
        open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
      aria-hidden={!open}
    >
      <div
        className="absolute inset-0 bg-bg/95 backdrop-blur-md"
        onClick={onClose}
      />
      <div
        className={`relative h-full w-full flex flex-col justify-between container-px py-8 transition-transform duration-500 ease-out ${
          open ? 'translate-y-0' : '-translate-y-4'
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="font-display text-xl text-text-primary">
            wonder<span className="text-accent">_</span>land
          </span>
          <button
            onClick={onClose}
            aria-label="Fermer le menu"
            className="flex items-center justify-center w-11 h-11 rounded-full border border-border text-text-primary"
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        <nav aria-label="Navigation principale (mobile)" className="flex flex-col gap-2">
          {NAV_ITEMS.map((item, i) => (
            <Link
              key={item.label}
              to={item.href}
              onClick={onClose}
              className="font-display text-4xl text-text-primary py-3 border-b border-border"
              style={{
                transitionDelay: `${i * 60}ms`,
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center justify-between">
          <a href={CONTACT.phoneHref} className="font-body text-sm text-text-secondary">
            {CONTACT.phoneDisplay}
          </a>
          <SocialIcons />
        </div>
      </div>
    </div>
  )
}
