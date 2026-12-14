import { achievements } from '../data/content'
import Section from './Section'

export default function Achievements() {
  return (
    <Section id="achievements" title="Achievements">
      <ul className="grid gap-5">
        {achievements.map((item) => (
          <li key={item.title}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6">
              <h3 className="font-semibold text-heading">{item.title}</h3>
              {item.date && <p className="text-muted">{item.date}</p>}
            </div>
            <p>{item.detail}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
