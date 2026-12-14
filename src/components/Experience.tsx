import { experience } from '../data/content'
import Section from './Section'

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      {experience.map((job) => (
        <article key={job.company}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-6">
            <h3 className="text-lg font-semibold text-heading">
              {job.role}, {job.company}
            </h3>
            <p className="text-muted">{job.period}</p>
          </div>
          <p className="text-muted">
            {job.companyNote}, {job.location}
          </p>
          <ul className="bullets mt-4">
            {job.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </article>
      ))}
    </Section>
  )
}
