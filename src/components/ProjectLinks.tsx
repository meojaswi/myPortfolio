import type { Project } from '../data/content'
import Icon from './Icon'

export default function ProjectLinks({ project }: { project: Project }) {
  return (
    <>
      <a href={project.repo} className="button" aria-label={`GitHub: ${project.title} repository`}>
        <Icon name="github" />
        GitHub
      </a>
      {project.live && (
        <a href={project.live} className="button" aria-label={`Live site: ${project.title}`}>
          <Icon name="external" />
          Live site
        </a>
      )}
    </>
  )
}
