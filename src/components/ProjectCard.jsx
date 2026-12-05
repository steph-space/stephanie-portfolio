import { Media } from './Media'

export default function ProjectCard({ project }) {
  const cover = project.cover

  return (
    <article className="project-card">
      <a className="project-card__link" href={`#/work/${project.slug}`}>
        <div className="project-card__cover">
          <Media
            src={cover.src}
            alt={cover.alt}
            title={project.title}
            label={project.category}
            accent={project.accent}
            soft={project.accentSoft}
            ratio={'4 / 3'}
            fit={cover.fit || 'cover'}
            position={cover.position || 'center center'}
            className="project-card__media"
          />
          {project.isNew ? <span className="project-card__badge">New</span> : null}
        </div>

        <div className="project-card__body">
          <div className="project-card__heading">
            <h3>{project.title}</h3>
            <span className="project-card__meta">{project.category}</span>
          </div>
          <p className="project-card__subtitle">{project.subtitle}</p>
        </div>
      </a>
    </article>
  )
}
