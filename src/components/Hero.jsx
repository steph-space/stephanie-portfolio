import { useState } from 'react'
import { profile, socials } from '../data/site'
import { useSectionNav } from '../lib/router'
import SocialIcon from './SocialIcon'

function Portrait() {
  const [failed, setFailed] = useState(false)

  return (
    <div className="portrait">
      {!failed ? (
        <img
          src="/portrait.jpg"
          alt={`${profile.fullName} portrait`}
          width="1296"
          height="1616"
          fetchPriority="high"
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : null}
    </div>
  )
}

export default function Hero() {
  const goToSection = useSectionNav()

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container hero__inner">
        <div className="hero__stage">
          <div className="hero__headline">
            <h1 className="hero__name" id="hero-title">
              <span className="hero__word">{profile.firstName}</span>
              <span className="hero__word hero__word--outline">{profile.lastName}</span>
            </h1>
          </div>

          <div className="hero__portrait-wrap">
            <Portrait />
          </div>

          <div className="hero__stage-spacer" aria-hidden="true" />
        </div>

        <div className="hero__foot">
          <div className="hero__intro">
            <p className="hero__role">{profile.role}</p>
            <p className="hero__tagline">{profile.tagline}</p>
            <div className="hero__cta">
              <a className="button button--dark" href={`mailto:${profile.email}`}>
                Let&rsquo;s work together
                <span aria-hidden="true">&rarr;</span>
              </a>
              <button type="button" className="text-link" onClick={() => goToSection('work')}>
                Selected work
                <span aria-hidden="true">&darr;</span>
              </button>
            </div>
          </div>

          <ul className="hero__socials" aria-label="Social profiles">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  className="hero__social-item"
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`${social.label} (opens in new tab)`}
                >
                  <span className="hero__social-mark" aria-hidden="true">
                    <SocialIcon name={social.label} size={11} />
                  </span>
                  <span>{social.label}</span>
                  <span className="hero__social-arrow" aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
