import { profile } from '../data/site'

export default function Footer() {
  const scrollTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <a className="site-footer__brand" href="#/" aria-label="Back to home">
            <span className="site-footer__mark">{profile.initials}</span>
            <span>{profile.fullName}</span>
          </a>
          <p className="site-footer__note">{profile.role}</p>
        </div>
        <div className="site-footer__bottom">
          <p>© {new Date().getFullYear()} {profile.fullName}. All rights reserved.</p>
          <p>{profile.location}</p>
          <button type="button" className="site-footer__top-link" onClick={scrollTop}>
            Back to top
            <span aria-hidden="true">↑</span>
          </button>
        </div>
      </div>
    </footer>
  )
}
