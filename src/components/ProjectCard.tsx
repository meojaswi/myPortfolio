import { Link } from 'react-router-dom'
import type { Project } from '../data/content'
import ProjectLinks from './ProjectLinks'
import StackChips from './StackChips'

export default function ProjectCard({ project }: { project: Project }) {
  const path = `/projects/${project.slug}`
  return (
    <article className="rounded-lg border border-line bg-surface p-5 transition-colors hover:border-edge sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 className="text-xl font-semibold text-heading">
          <Link to={path} className="hover:text-accent">
            {project.title}
          </Link>
        </h3>
        {project.status && <p className="text-sm text-muted">{project.status}</p>}
      </div>
      <p className="mt-2 text-heading">{project.summary}</p>
      <div className="mt-4">
        <StackChips items={project.stack} />
      </div>
      <ul className="bullets mt-5">
        {project.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <ProjectLinks project={project} />
        <Link to={path} className="text-link px-1 py-2" aria-label={`How it works: ${project.title}`}>
          How it works
        </Link>
      </div>
    </article>
  )
}
