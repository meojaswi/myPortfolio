import { Link } from 'react-router-dom'
import { profile } from '../data/content'

const sections = ['Experience', 'Projects', 'Skills', 'Contact']

export default function Header() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-5">
      <Link to="/" className="py-2 font-semibold text-heading hover:text-accent">
        {profile.name}
      </Link>
      <nav aria-label="Main">
        <ul className="-mx-2 flex flex-wrap text-[0.9375rem]">
          {sections.map((name) => (
            <li key={name}>
              <Link to={`/#${name.toLowerCase()}`} className="block px-2 py-2 hover:text-accent">
                {name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
