import { education } from '../data/content'
import Section from './Section'

export default function Education() {
  return (
    <Section id="education" title="Education">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6">
        <h3 className="text-lg font-semibold text-heading">{education.school}</h3>
        <p className="text-muted">{education.period}</p>
      </div>
      <p>{education.degree}</p>
      <p>{education.grade}</p>
      <p className="text-muted">{education.location}</p>
    </Section>
  )
}
