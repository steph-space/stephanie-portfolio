import { useState } from 'react'
import { services } from '../data/site'
import Reveal from './Reveal'

function ServicePanel({ service, index }) {
  return (
    <div className="service-panel__grid">
      <div className="service-panel__copy">
        <p className="service-panel__index">
          {String(index + 1).padStart(2, '0')} / Capability
        </p>
        <p className="service-panel__description">{service.description}</p>
        <ul className="service-panel__tags">
          {service.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>
      <div className="service-panel__visual" aria-hidden="true">
        <div className="service-panel__card service-panel__card--back">
          <span>System</span>
          <i />
          <i />
        </div>
        <div className="service-panel__card service-panel__card--mid">
          <span>Flow</span>
          <i />
          <i />
          <i />
        </div>
        <div className="service-panel__card service-panel__card--front">
          <span>Interface</span>
          <i />
          <i />
        </div>
      </div>
    </div>
  )
}

export default function Services() {
  const [active, setActive] = useState(services[0].id)

  return (
    <section className="section section--service" id="service" aria-labelledby="service-title">
      <div className="container">
        <div className="section__watermark" aria-hidden="true">
          Service
        </div>

        <Reveal className="section__head section__head--tight">
          <div>
            <p className="eyebrow">
              <span aria-hidden="true">/</span> Service
            </p>
            <h2 className="section__title" id="service-title">
              What I can take on.
            </h2>
          </div>
          <p className="section__note">
            From a single landing page to a full product system.
          </p>
        </Reveal>

        <div className="services">
          {services.map((service, index) => {
            const isOpen = active === service.id
            return (
              <Reveal key={service.id} delay={index * 40} className="service">
                <h3 className="service__heading">
                  <button
                    type="button"
                    className={`service__trigger${isOpen ? ' is-open' : ''}`}
                    aria-expanded={isOpen}
                    aria-controls={`service-panel-${service.id}`}
                    onClick={() => setActive(isOpen ? null : service.id)}
                  >
                    <span className="service__index">{String(index + 1).padStart(2, '0')}</span>
                    <span className="service__title">{service.title}</span>
                    <span className="service__icon" aria-hidden="true">
                      <span />
                      <span />
                    </span>
                  </button>
                </h3>
                <div
                  id={`service-panel-${service.id}`}
                  className={`service__panel${isOpen ? ' is-open' : ''}`}
                  role="region"
                  aria-label={service.title}
                >
                  <div className="service__panel-inner">
                    <ServicePanel service={service} index={index} />
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
