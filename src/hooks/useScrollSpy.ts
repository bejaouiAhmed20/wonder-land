import { useEffect, useState } from 'react'

/**
 * Tracks which section id is currently most visible in the viewport.
 * Used to highlight the active category in the sticky menu filters.
 */
export function useScrollSpy(sectionIds: string[], offset = 160) {
  const [activeId, setActiveId] = useState(sectionIds[0])

  useEffect(() => {
    function handleScroll() {
      const scrollPos = window.scrollY + offset

      let current = sectionIds[0]
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.offsetTop <= scrollPos) {
          current = id
        }
      }
      setActiveId((prev) => (prev === current ? prev : current))
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [sectionIds, offset])

  return activeId
}
