import { profile } from '../data/content'

export default function Footer() {
  return (
    <footer className="border-t border-line py-8 text-sm text-muted">
      <p>{profile.name}, Bengaluru, India</p>
    </footer>
  )
}
