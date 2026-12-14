import { contactLinks, profile } from '../data/content'
import Section from './Section'

export default function Contact() {
  return (
    <Section id="contact" title="Contact">
      <dl className="grid gap-3">
        {contactLinks.map(({ label, href }) => (
          <div key={label} className="flex flex-wrap gap-x-4">
            <dt className="w-20 text-muted">{label}</dt>
            <dd className="min-w-0 break-words">
              <a href={href} className="text-link">
                {label === 'Email' ? profile.email : href.replace('https://', '')}
              </a>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
