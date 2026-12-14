import { profile } from '../data/content'
import Section from './Section'

export default function About() {
  return (
    <Section id="about" title="About">
      <p className="max-w-prose text-lg">{profile.about}</p>
    </Section>
  )
}
