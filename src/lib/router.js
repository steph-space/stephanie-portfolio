import { useCallback, useEffect, useState } from 'react'

/** Tiny hash router — keeps the site static-host friendly on Vercel. */
export function parseRoute(hash) {
  const clean = (hash || '').replace(/^#/, '')
  const match = clean.match(/^\/work\/([a-z0-9-]+)/i)
  if (match) return { name: 'work', slug: match[1] }
  return { name: 'home' }
}

export function useRoute() {
  const [route, setRoute] = useState(() => parseRoute(window.location.hash))

  useEffect(() => {
    const onHashChange = () => setRoute(parseRoute(window.location.hash))
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  return route
}

export function navigate(path) {
  const next = path.startsWith('#') ? path : `#${path}`
  if (window.location.hash === next) {
    window.dispatchEvent(new HashChangeEvent('hashchange'))
  } else {
    window.location.hash = next
  }
}

export function scrollToSection(id, delay = 60) {
  const el = document.getElementById(id)
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.setTimeout(() => {
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  }, delay)
}

export function useSectionNav() {
  return useCallback((id) => {
    if (parseRoute(window.location.hash).name !== 'home') {
      navigate('/')
      scrollToSection(id, 120)
    } else {
      scrollToSection(id)
    }
  }, [])
}
