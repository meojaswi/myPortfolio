import { projects, site } from '../data/content'

export interface Seo {
  title: string
  description: string
  url: string
}

export function getSeo(pathname: string): Seo {
  const path = pathname.replace(/\/+$/, '') || '/'
  if (path === '/') return { title: site.title, description: site.description, url: `${site.url}/` }

  const project = projects.find((p) => path === `/projects/${p.slug}`)
  if (project) {
    return {
      title: `${project.title}: ${project.tagline} | Kumar Ojaswi`,
      description: project.summary,
      url: site.url + path,
    }
  }
  return { title: 'Page not found | Kumar Ojaswi', description: site.description, url: `${site.url}/` }
}
