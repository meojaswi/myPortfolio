import type { ReactNode } from 'react'

interface Props {
  id: string
  title: string
  children: ReactNode
}

export default function Section({ id, title, children }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="grid scroll-mt-4 gap-x-10 gap-y-6 border-t border-line py-12 md:grid-cols-[9rem_1fr] md:py-16"
    >
      <h2 id={`${id}-title`} className="text-xl font-semibold text-heading">
        {title}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  )
}
