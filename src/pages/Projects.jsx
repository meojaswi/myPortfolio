import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section className="space-y-6">
      {projects.map((p) => (
        <a
          key={p.title}
          href={p.link}
          target="_blank"
          rel="noreferrer"
          className="block border border-neutral-800 rounded-lg p-4 hover:border-emerald-400/50 transition-colors"
        >
          <h2 className="font-mono text-neutral-100">{p.title}</h2>
          <p className="text-neutral-500 text-sm mt-1">{p.description}</p>
          <p className="text-neutral-600 text-xs mt-2">{p.tech.join(" · ")}</p>
        </a>
      ))}
    </section>
  );
}
