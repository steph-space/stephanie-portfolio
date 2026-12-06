import { useState } from 'react'
import { profile, socials } from '../data/site'
import Reveal from './Reveal'
import SocialIcon from './SocialIcon'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section className="section section--contact" id="contact" aria-labelledby="contact-title">
      <div className="contact__glow" aria-hidden="true" />
      <div className="container contact__inner">
        <Reveal>
          <p className="availability availability--static">
            <span className="availability__dot" aria-hidden="true" />
            <span>{profile.availability}</span>
          </p>
        </Reveal>

        <Reveal delay={60}>
          <h2 className="contact__title" id="contact-title">
            Have a project
            <br />
            in mind?
          </h2>
        </Reveal>

        <Reveal delay={110}>
          <p className="contact__copy">
            Let&rsquo;s create something thoughtful, useful, and beautifully designed.
          </p>
        </Reveal>

        <Reveal className="contact__actions" delay={160}>
          <a className="button button--dark button--lg" href={`mailto:${profile.email}`}>
            Let&rsquo;s work together
            <span aria-hidden="true">&rarr;</span>
          </a>
          <button type="button" className="button button--ghost button--lg" onClick={copyEmail}>
            {copied ? 'Email copied' : 'Copy email'}
          </button>
        </Reveal>

        <div className="contact__details">
          <a className="contact__detail" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <div className="contact__phones">
            {profile.phones.map((phone) => (
              <a key={phone} className="contact__detail" href={`tel:${phone.replace(/\s+/g, '')}`}>
                {phone}
              </a>
            ))}
          </div>
          <div className="contact__socials" aria-label="Social profiles">
            {socials.map((social) => (
              <a
                key={social.label}
                className="contact__social-link"
                href={social.href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${social.label} (opens in new tab)`}
              >
                <SocialIcon name={social.label} size={14} />
                <span>{social.label}</span>
              </a>
            ))}
          </div>
          <p className="contact__location">{profile.location}</p>
        </div>
      </div>
    </section>
  )
}
