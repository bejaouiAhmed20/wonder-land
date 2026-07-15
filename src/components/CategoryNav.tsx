import { useEffect, useRef } from 'react'
import { MENU_CATEGORIES, ALL_CATEGORY_ID } from '../data/menuData'

type CategoryNavProps = {
  activeId: string
  onSelect: (id: string) => void
}

const FILTERS = [{ id: ALL_CATEGORY_ID, label: 'Tout' }, ...MENU_CATEGORIES.map((c) => ({ id: c.id, label: c.label }))]

export default function CategoryNav({ activeId, onSelect }: CategoryNavProps) {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const activeBtnRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    activeBtnRef.current?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    })
  }, [activeId])

  return (
    <div className="sticky top-20 z-30 bg-bg/95 backdrop-blur-md border-b border-border">
      <div
        ref={scrollerRef}
        className="container-px flex items-center gap-2 overflow-x-auto no-scrollbar py-4"
        role="tablist"
        aria-label="Filtrer les catégories du menu"
      >
        {FILTERS.map((filter) => {
          const isActive = activeId === filter.id
          return (
            <button
              key={filter.id}
              ref={isActive ? activeBtnRef : null}
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelect(filter.id)}
              className={`shrink-0 font-body text-sm px-4 py-2 rounded-full border transition-colors duration-300 whitespace-nowrap ${
                isActive
                  ? 'bg-text-primary text-bg border-text-primary'
                  : 'border-border text-text-secondary hover:text-text-primary hover:border-border-strong'
              }`}
            >
              {filter.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
