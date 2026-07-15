import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, Phone } from 'lucide-react'
import { NAV_ITEMS } from '../constants/navigation'
import { CONTACT } from '../constants/constants'
import { useScrolled } from '../hooks/useScrolled'
import MobileMenu from './MobileMenu'
import Logo from './Logo'

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const scrolled = useScrolled(40)
  const location = useLocation()

  const solid = scrolled || location.pathname !== '/'

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
          solid ? 'bg-bg/85 backdrop-blur-md border-b border-border' : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="container-px flex items-center justify-between h-20">
          <Logo />

          <nav aria-label="Navigation principale" className="hidden md:flex items-center gap-9">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.isRoute && location.pathname === item.href && item.href !== '/'
              return (
                <Link
                  key={item.label}
                  to={item.href}
                  className={`group relative font-body text-sm tracking-wide transition-colors duration-300 ${
                    isActive ? 'text-text-primary' : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 -bottom-1.5 h-px bg-accent transition-all duration-400 ease-out ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              )
            })}
          </nav>

          <div className="hidden md:flex items-center gap-6">
            <a
              href={CONTACT.phoneHref}
              className="inline-flex items-center gap-2 font-body text-sm text-text-secondary hover:text-text-primary transition-colors duration-300"
            >
              <Phone size={15} strokeWidth={1.5} />
              {CONTACT.phoneDisplay}
            </a>
            <Link
              to="/menu"
              className="font-body text-sm px-5 py-2.5 border border-text-primary text-text-primary hover:bg-text-primary hover:text-bg transition-colors duration-300"
            >
              Voir le menu
            </Link>
          </div>

          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Ouvrir le menu de navigation"
            className="md:hidden flex items-center justify-center w-11 h-11 -mr-2 text-text-primary"
          >
            <Menu size={22} strokeWidth={1.5} />
          </button>
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  )
}
