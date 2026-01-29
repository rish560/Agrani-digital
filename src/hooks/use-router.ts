import { useState, useEffect, useCallback } from 'react'

export type RouteSection = 'home' | 'services' | 'about' | 'vision' | 'blog' | 'contact'

const VALID_ROUTES: RouteSection[] = ['home', 'services', 'about', 'vision', 'blog', 'contact']

function getInitialRoute(): RouteSection {
  const hash = window.location.hash.slice(1)
  const path = window.location.pathname.slice(1)
  
  const route = hash || path || 'home'
  
  return VALID_ROUTES.includes(route as RouteSection) ? (route as RouteSection) : 'home'
}

export function useRouter() {
  const [currentSection, setCurrentSection] = useState<RouteSection>(getInitialRoute)

  const navigate = useCallback((section: RouteSection) => {
    if (!VALID_ROUTES.includes(section)) {
      section = 'home'
    }
    
    setCurrentSection(section)
    
    const newPath = section === 'home' ? '/' : `/${section}`
    const newHash = section === 'home' ? '' : `#${section}`
    
    window.history.pushState({ section }, '', newPath)
    window.location.hash = newHash
    
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      const section = event.state?.section || getInitialRoute()
      setCurrentSection(section)
      window.scrollTo(0, 0)
    }

    const handleHashChange = () => {
      const hash = window.location.hash.slice(1)
      if (hash && VALID_ROUTES.includes(hash as RouteSection)) {
        setCurrentSection(hash as RouteSection)
      }
    }

    window.addEventListener('popstate', handlePopState)
    window.addEventListener('hashchange', handleHashChange)

    const initialSection = getInitialRoute()
    if (initialSection !== currentSection) {
      setCurrentSection(initialSection)
    }

    return () => {
      window.removeEventListener('popstate', handlePopState)
      window.removeEventListener('hashchange', handleHashChange)
    }
  }, [currentSection])

  return {
    currentSection,
    navigate,
  }
}
