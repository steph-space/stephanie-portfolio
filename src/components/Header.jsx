import { useEffect, useState } from 'react'
import { nav, profile } from '../data/site'
import { navigate, useSectionNav } from '../lib/router'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const goToSection = useSectionNav()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('is-locked', open)
    return () => document.body.classList.remove('is-locked')
  }, [open])

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const handleSection = (id) => {
    setOpen(false)
    goToSection(id)
  }

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="site-header__inner">
          <button
            type="button"
            className="availability"
            onClick={() => handleSection('contact')}
          >
            <span className="availability__dot" aria-hidden="true" />
            <span>{profile.availability}</span>
          </button>

          <nav className="site-nav" aria-label="Primary">
            {nav.map((item) => (
              <button
                key={item.id}
                type="button"
                className="site-nav__link"
                onClick={() => handleSection(item.id)}
              >
                <span>{item.label}</span>
                <sup>{item.index}</sup>
              </button>
            ))}
          </nav>

          <div className="site-header__actions">
            <a className="button button--dark button--sm" href={`mailto:${profile.email}`}>
              Let&rsquo;s work together
              <span aria-hidden="true">↗</span>
            </a>
            <button
              type="button"
              className={`menu-toggle${open ? ' is-open' : ''}`}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((value) => !value)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`mobile-menu${open ? ' is-open' : ''}`}
        hidden={!open}
      >
        <nav className="mobile-menu__nav" aria-label="Mobile">
          {nav.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSection(item.id)}
              style={{ '--i': index }}
            >
              <span className="mobile-menu__index">{item.index}</span>
              {item.label}
              <span aria-hidden="true">↗</span>
            </button>
          ))}
        </nav>
        <div className="mobile-menu__footer">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <button
            type="button"
            onClick={() => {
              setOpen(false)
              navigate('/')
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          >
            Back to top
          </button>
        </div>
      </div>
    </>
  )
}
