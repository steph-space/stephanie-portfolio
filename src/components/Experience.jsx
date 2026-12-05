import { experience } from '../data/site'
import Reveal from './Reveal'

export default function Experience() {
  return (
    <section className="section section--experience" id="experience" aria-labelledby="experience-title">
      <div className="container">
        <div className="section__watermark section__watermark--dark" aria-hidden="true">
          Experience
        </div>

        <Reveal className="experience__head">
          <h2 className="section__title section__title--slash" id="experience-title">
            <span aria-hidden="true">/</span> Experience
          </h2>
          <p className="experience__years">
            Hands-on product
            <span>work</span>
          </p>
        </Reveal>

        <ul className="experience-list">
          {experience.map((item, index) => (
            <Reveal as="li" key={item.company} delay={index * 45} className="experience-row">
              <div className="experience-row__main">
                <span className="experience-row__company">{item.company}</span>
                <span className="experience-row__role">{item.role}</span>
              </div>
              <div className="experience-row__side">
                <span className="experience-row__period">{item.period}</span>
                <span className="experience-row__dot" aria-hidden="true" />
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
