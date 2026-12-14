import { skills } from '../data/content'
import Section from './Section'

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-[12rem_1fr]">
        {skills.map((group) => (
          <div key={group.name} className="sm:contents">
            <dt className="font-semibold text-heading">{group.name}</dt>
            <dd>{group.items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
