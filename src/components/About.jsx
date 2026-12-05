import { profile, skills, tools } from '../data/site'
import Reveal from './Reveal'

export default function About() {
  return (
    <section className="section section--about" id="about" aria-labelledby="about-title">
      <div className="container">
        <div className="about__grid">
          <Reveal className="about__aside">
            <p className="eyebrow">
              <span aria-hidden="true">/</span> About
            </p>
            <p className="about__kicker">
              Thinking, crafting
              <br />
              &amp; problem solving.
            </p>
            <div className="about__portrait" aria-hidden="true">
              <span>{profile.initials}</span>
              <em>{profile.location}</em>
            </div>
          </Reveal>

          <div className="about__body">
            <Reveal>
              <h2 className="about__statement" id="about-title">
                Designing thoughtful digital experiences
                <span className="serif"> that feel clear, useful and human.</span>
              </h2>
            </Reveal>

            <Reveal className="about__copy" delay={80}>
              {profile.biography.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </Reveal>

            <Reveal className="about__skills" delay={120}>
              <p className="about__skills-label">Core competencies</p>
              <ul className="skill-list">
                {skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="about__skills" delay={160}>
              <p className="about__skills-label">Selected stack &amp; tools</p>
              <ul className="skill-list">
                {tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
