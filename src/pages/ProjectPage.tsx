import { Link, useParams } from 'react-router-dom'
import ArchitectureDiagram from '../components/ArchitectureDiagram'
import ProjectLinks from '../components/ProjectLinks'
import Section from '../components/Section'
import StackChips from '../components/StackChips'
import { projects } from '../data/content'
import NotFoundPage from './NotFoundPage'

export default function ProjectPage() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)
  if (!project) return <NotFoundPage />

  return (
    <article>
      <div className="pb-12 pt-8 sm:pt-12">
        <Link to="/#projects" className="text-link inline-block py-2">
          All projects
        </Link>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-heading sm:text-5xl">{project.title}</h1>
        <p className="mt-2 text-xl text-heading">{project.tagline}</p>
        {project.status && <p className="mt-1 text-muted">{project.status}</p>}
        <p className="mt-4 max-w-prose text-lg">{project.summary}</p>
        <div className="mt-5">
          <StackChips items={project.stack} />
        </div>
        <div className="mt-7 flex flex-wrap gap-3">
          <ProjectLinks project={project} />
        </div>
      </div>

      <Section id="problem" title="The problem">
        <p className="max-w-prose">{project.problem}</p>
      </Section>

      <Section id="how-it-works" title="How it works">
        <ArchitectureDiagram stages={project.architecture} />
      </Section>

      <Section id="decisions" title="Key design decisions">
        <div className="grid max-w-prose gap-6">
          {project.decisions.map((decision) => (
            <div key={decision.title}>
              <h3 className="font-semibold text-heading">{decision.title}</h3>
              <p className="mt-1">{decision.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {project.next.length > 0 && (
        <Section id="next" title="What I’d do next">
          <ul className="bullets">
            {project.next.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Section>
      )}
    </article>
  )
}
