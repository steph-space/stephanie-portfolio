import { useState } from 'react'
import { projectFilters, projects } from '../data/projects'
import ProjectCard from './ProjectCard'
import Reveal from './Reveal'

export default function SelectedWork() {
  const [filter, setFilter] = useState('all')

  const visible = projects.filter((project) => {
    if (filter === 'all') return true
    if (filter === 'mobile') return project.category === 'Mobile'
    if (filter === 'desktop') return project.category === 'Desktop'
    return project.category === 'Web'
  })

  return (
    <section className="section section--work" id="work" aria-labelledby="work-title">
      <div className="container">
        <div className="section__watermark" aria-hidden="true">
          Portfolio
        </div>

        <Reveal className="section__head section__head--work">
          <div>
            <p className="eyebrow section__eyebrow">/ Portfolio</p>
            <h2 className="section__title" id="work-title">
              Selected Work
            </h2>
          </div>
        </Reveal>

        <Reveal className="work-toolbar" delay={60}>
          <div className="work-filters" role="group" aria-label="Filter projects">
            {projectFilters.map((option) => (
              <button
                key={option.id}
                type="button"
                className={`work-filter${filter === option.id ? ' is-active' : ''}`}
                aria-pressed={filter === option.id}
                onClick={() => setFilter(option.id)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="project-grid" aria-live="polite">
          {visible.map((project, index) => (
            <Reveal key={project.slug} delay={(index % 2) * 70} className="project-grid__item">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

