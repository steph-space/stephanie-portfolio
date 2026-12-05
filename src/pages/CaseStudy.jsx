import { useEffect } from 'react'
import { getProject, projects } from '../data/projects'
import { profile } from '../data/site'
import { DeviceFrame, Media } from '../components/Media'
import Reveal from '../components/Reveal'
import { navigate } from '../lib/router'

const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'problem', label: 'Problem' },
  { id: 'approach', label: 'Approach' },
  { id: 'experience', label: 'Experience' },
  { id: 'decisions', label: 'Design decisions' },
  { id: 'contribution', label: 'Contribution' },
]

function scrollTo(id) {
  const el = document.getElementById(id)
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const top = el.getBoundingClientRect().top + window.scrollY - 96
  window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' })
}

function GalleryBlock({ items, project }) {
  // Group consecutive phone items into rows for a cohesive presentation.
  const groups = []
  items.forEach((item) => {
    const last = groups[groups.length - 1]
    if (item.type === 'phone' && last && last.type === 'phone-row') {
      last.items.push(item)
    } else if (item.type === 'phone') {
      groups.push({ type: 'phone-row', items: [item] })
    } else {
      groups.push({ type: 'single', item })
    }
  })

  return (
    <div className="case-gallery">
      {groups.map((group) => {
        if (group.type === 'phone-row') {
          const rowClass =
            group.items.length === 1
              ? 'case-gallery__phones case-gallery__phones--solo'
              : group.items.length === 2
                ? 'case-gallery__phones case-gallery__phones--pair'
                : 'case-gallery__phones case-gallery__phones--trio'
          return (
            <div className={rowClass} key={group.items.map((i) => i.src).join('|')}>
              {group.items.map((item) => (
                <figure className="case-figure case-figure--phone" key={item.src}>
                  <div className="case-figure__stage case-figure__stage--phone">
                    <DeviceFrame
                      type="phone"
                      src={item.src}
                      alt={item.alt}
                      title={project.title}
                      label={item.label}
                      accent={project.accent}
                      soft={project.accentSoft}
                      fit={item.fit || 'cover'}
                      position={item.position || 'center top'}
                    />
                  </div>
                  <figcaption>
                    <span>{item.label}</span>
                    {item.caption ? <p>{item.caption}</p> : null}
                  </figcaption>
                </figure>
              ))}
            </div>
          )
        }

        const { item } = group
        const isFeature = item.type === 'laptop' || item.type === 'browser' || item.type === 'plain'
        return (
          <figure
            key={item.src}
            className={`case-figure case-figure--${item.type}${isFeature ? ' case-figure--feature' : ''}`}
          >
            <div className={`case-figure__stage case-figure__stage--${item.type}`}>
              <DeviceFrame
                type={item.type}
                src={item.src}
                alt={item.alt}
                title={project.title}
                label={item.label}
                accent={project.accent}
                soft={project.accentSoft}
                fit={item.fit || (item.type === 'plain' ? 'contain' : 'cover')}
                position={item.position || 'center top'}
                ratio={item.ratio}
              />
            </div>
            <figcaption>
              <span>{item.label}</span>
              {item.caption ? <p>{item.caption}</p> : null}
            </figcaption>
          </figure>
        )
      })}
    </div>
  )
}

export default function CaseStudy({ slug }) {
  const project = getProject(slug)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [slug])

  useEffect(() => {
    document.title = project
      ? `${project.title} — Case Study · ${profile.fullName}`
      : `Project not found · ${profile.fullName}`
  }, [project])

  if (!project) {
    return (
      <main id="main" className="case-missing container">
        <p className="eyebrow">/ Not found</p>
        <h1>That project doesn&rsquo;t exist.</h1>
        <button type="button" className="button button--dark" onClick={() => navigate('/')}>
          Back to home
        </button>
      </main>
    )
  }

  const currentIndex = projects.findIndex((item) => item.slug === project.slug)
  const nextProject = projects[(currentIndex + 1) % projects.length]

  return (
    <main id="main" className="case" style={{ '--project-accent': project.accent, '--project-soft': project.accentSoft }}>
      <div className="container">
        <nav className="case-back" aria-label="Breadcrumb">
          <a href="#/">
            <span aria-hidden="true">&larr;</span> All work
          </a>
          <span aria-hidden="true">/</span>
          <span>{project.title}</span>
        </nav>

        <header className="case-hero">
          <div className="case-hero__kicker">
            <span>Case study</span>
            <span>{project.year}</span>
            {project.isNew ? <span className="case-hero__badge">New</span> : null}
          </div>
          <h1 className="case-hero__title">{project.title}</h1>
          <p className="case-hero__subtitle">{project.subtitle}</p>
          <p className="case-hero__summary">{project.summary}</p>

          <dl className="case-meta">
            <div>
              <dt>Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>Scope</dt>
              <dd>{project.scope}</dd>
            </div>
            <div>
              <dt>Platform</dt>
              <dd>{project.platform}</dd>
            </div>
            <div>
              <dt>Context</dt>
              <dd>{project.studio}</dd>
            </div>
          </dl>
        </header>
      </div>

      <div className="container container--wide">
        <Reveal className="case-cover">
          <Media
            src={project.cover.src}
            alt={project.cover.alt}
            title={project.title}
            label={project.tags[0]}
            accent={project.accent}
            soft={project.accentSoft}
            ratio={project.cover.ratio || '16 / 9'}
            fit={project.cover.fit || 'cover'}
            position={project.cover.position || 'center top'}
            className="case-cover__media"
          />
          <div className="case-cover__caption">
            <span>{project.eyebrow}</span>
            <span>{project.studio}</span>
          </div>
        </Reveal>
      </div>

      <div className="container case-layout">
        <aside className="case-toc" aria-label="Case study contents">
          <p className="case-toc__label">Contents</p>
          <ul>
            {sections.map((section, index) => (
              <li key={section.id}>
                <button type="button" onClick={() => scrollTo(section.id)}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  {section.label}
                </button>
              </li>
            ))}
          </ul>
          <div className="case-toc__foot">
            <span>Role</span>
            <p>{project.role}</p>
          </div>
        </aside>

        <article className="case-body">
          <Reveal as="section" id="overview" className="case-section">
            <p className="eyebrow">
              <span aria-hidden="true">01 /</span> Overview
            </p>
            {project.overview.map((paragraph) => (
              <p className="case-lead" key={paragraph.slice(0, 24)}>
                {paragraph}
              </p>
            ))}
          </Reveal>

          <Reveal as="section" id="problem" className="case-section">
            <p className="eyebrow">
              <span aria-hidden="true">02 /</span> Problem
            </p>
            <h2 className="case-heading">{project.problem.title}</h2>
            <p className="case-text">{project.problem.body}</p>
            <ul className="case-points">
              {project.problem.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal as="section" id="approach" className="case-section">
            <p className="eyebrow">
              <span aria-hidden="true">03 /</span> Approach
            </p>
            <blockquote className="case-quote">{project.solution}</blockquote>
          </Reveal>

          <Reveal as="section" id="experience" className="case-section">
            <p className="eyebrow">
              <span aria-hidden="true">04 /</span> Product experience
            </p>
            <h2 className="case-heading">How the experience is structured.</h2>

            <GalleryBlock items={project.gallery} project={project} />

            <div className="case-workflows">
              {project.workflows.map((flow, index) => (
                <div className="case-workflow" key={flow.title}>
                  <span className="case-workflow__index">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{flow.title}</h3>
                    <p>{flow.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal as="section" id="decisions" className="case-section">
            <p className="eyebrow">
              <span aria-hidden="true">05 /</span> Design decisions
            </p>
            <h2 className="case-heading">What shaped the interface.</h2>
            <ol className="decision-list">
              {project.decisions.map((decision) => (
                <li key={decision.title}>
                  <h3>{decision.title}</h3>
                  <p>{decision.body}</p>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal as="section" id="contribution" className="case-section">
            <p className="eyebrow">
              <span aria-hidden="true">06 /</span> Role &amp; contribution
            </p>
            <h2 className="case-heading">My contribution.</h2>
            <ul className="contribution-list">
              {project.contribution.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="case-reflection">{project.reflection}</p>
          </Reveal>
        </article>
      </div>

      <div className="container">
        <section className="next-project" aria-label="Next project">
          <p className="eyebrow">/ Next project</p>
          <a href={`#/work/${nextProject.slug}`} className="next-project__link">
            <span className="next-project__title">{nextProject.title}</span>
            <span className="next-project__arrow" aria-hidden="true">
              &rarr;
            </span>
          </a>
          <p className="next-project__note">{nextProject.subtitle}</p>
        </section>

        <section className="case-contact">
          <div>
            <p className="eyebrow">/ Contact</p>
            <h2>
              Like this direction? Let&rsquo;s make something <span className="serif">better.</span>
            </h2>
          </div>
          <a className="button button--dark" href={`mailto:${profile.email}`}>
            Start a conversation
            <span aria-hidden="true">&rarr;</span>
          </a>
        </section>
      </div>
    </main>
  )
}
