import { useEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
import { getSeo } from '../lib/seo'

/** Keeps the title, scroll position and keyboard focus right when the route changes. */
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const navigationType = useNavigationType()
  const lastPath = useRef(pathname)

  useEffect(() => {
    const changedPage = lastPath.current !== pathname
    lastPath.current = pathname

    const seo = getSeo(pathname)
    document.title = seo.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', seo.description)

    if (changedPage) document.getElementById('main')?.focus({ preventScroll: true })
    // The browser restores the position itself on load and on back/forward.
    if (navigationType === 'POP') return
    const target = hash ? document.getElementById(hash.slice(1)) : null
    const behavior = changedPage ? 'instant' : 'auto'
    if (target) target.scrollIntoView({ behavior })
    else window.scrollTo({ top: 0, behavior })
  }, [pathname, hash, key, navigationType])

  return null
}
