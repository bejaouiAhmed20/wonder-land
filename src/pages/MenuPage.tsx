import { useEffect, useRef, useState } from 'react'
import CategoryNav from '../components/CategoryNav'
import MenuItemCard from '../components/MenuItemCard'
import Reveal from '../components/Reveal'
import { usePageSeo } from '../hooks/usePageSeo'
import { SEO } from '../constants/constants'
import { MENU_CATEGORIES, ALL_CATEGORY_ID } from '../data/menuData'

const HEADER_OFFSET = 152 // fixed header (80px) + sticky category bar (~72px)

export default function MenuPage() {
  usePageSeo(SEO.menu.title, SEO.menu.description)

  const [activeId, setActiveId] = useState<string>(ALL_CATEGORY_ID)
  const topRef = useRef<HTMLDivElement>(null)
  const isClickScrolling = useRef(false)

  const sectionIds = MENU_CATEGORIES.map((c) => c.id)

  useEffect(() => {
    function handleScroll() {
      if (isClickScrolling.current) return

      const scrollPos = window.scrollY + HEADER_OFFSET + 40
      const firstSection = document.getElementById(sectionIds[0])

      if (firstSection && window.scrollY < firstSection.offsetTop - HEADER_OFFSET - 60) {
        setActiveId(ALL_CATEGORY_ID)
        return
      }

      let current = sectionIds[0]
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.offsetTop <= scrollPos) current = id
      }
      setActiveId((prev) => (prev === current ? prev : current))
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function handleSelect(id: string) {
    isClickScrolling.current = true
    setActiveId(id)

    if (id === ALL_CATEGORY_ID) {
      topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } else {
      const el = document.getElementById(id)
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET + 1
        window.scrollTo({ top, behavior: 'smooth' })
      }
    }

    window.setTimeout(() => {
      isClickScrolling.current = false
    }, 700)
  }

  return (
    <div>
      <div ref={topRef} className="pt-32 md:pt-40 pb-14 md:pb-16 container-px scroll-mt-24">
        <p className="font-body text-xs tracking-[0.28em] uppercase text-accent mb-4">
          <span aria-hidden="true">_</span> La carte
        </p>
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-text-primary max-w-2xl text-balance">
          Le menu complet de wonder_land
        </h1>
        <p className="mt-5 max-w-xl font-body text-base text-text-secondary leading-relaxed">
          Du petit-déjeuner aux cocktails sans alcool, chaque plat est préparé
          chaque jour avec des produits frais et de saison. Tous les prix sont
          indiqués en dinars tunisiens.
        </p>
      </div>

      <CategoryNav activeId={activeId} onSelect={handleSelect} />

      <div className="container-px">
        {MENU_CATEGORIES.map((category) => (
          <section
            key={category.id}
            id={category.id}
            aria-labelledby={`${category.id}-heading`}
            className="py-14 md:py-16 border-b border-border scroll-mt-[152px]"
          >
            <Reveal>
              <h2
                id={`${category.id}-heading`}
                className="font-display text-2xl sm:text-3xl text-text-primary mb-2"
              >
                {category.label}
              </h2>
              <div className="w-10 h-px bg-accent mb-6" />
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-x-12">
              {category.items.map((item, i) => (
                <Reveal key={item.id} delay={Math.min(i, 4) * 60}>
                  <MenuItemCard item={item} />
                </Reveal>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="container-px py-16 text-center">
        <p className="font-body text-sm text-text-muted">
          Prix nets, exprimés en dinars tunisiens (DT). Liste non exhaustive, susceptible d'évoluer selon la saison.
        </p>
      </div>
    </div>
  )
}
