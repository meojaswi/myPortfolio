export default function StackChips({ items }: { items: string[] }) {
  return (
    <ul aria-label="Tech stack" className="flex flex-wrap gap-2 text-sm">
      {items.map((item) => (
        <li key={item} className="rounded bg-raised px-2 py-0.5">
          {item}
        </li>
      ))}
    </ul>
  )
}
