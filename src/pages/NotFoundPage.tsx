import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="py-24">
      <h1 className="text-4xl font-bold text-heading">Page not found</h1>
      <p className="mt-4">This page doesn’t exist, or it was part of the old site.</p>
      <Link to="/" className="button mt-8">
        Go to the homepage
      </Link>
    </div>
  )
}
