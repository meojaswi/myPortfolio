import { links, profile } from '../data/content'
import Icon from './Icon'

export default function Hero() {
  return (
    <div className="pb-16 pt-12 sm:pb-24 sm:pt-20">
      <h1 className="text-5xl font-bold tracking-tight text-heading sm:text-7xl">{profile.name}</h1>
      <p className="mt-5 text-2xl text-heading sm:text-3xl">{profile.headline}</p>
      <p className="mt-3 max-w-prose text-lg">{profile.status}</p>
      <div className="mt-8 flex flex-wrap gap-2 sm:gap-3">
        <a href={profile.resume} download="Kumar_Ojaswi_Resume.pdf" className="button button-primary">
          <Icon name="download" />
          Resume
        </a>
        <a href={links.github} className="button">
          <Icon name="github" />
          GitHub
        </a>
        <a href={links.linkedin} className="button">
          <Icon name="linkedin" />
          LinkedIn
        </a>
      </div>
    </div>
  )
}
