import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section className="space-y-6">
      <h1
        className="text-2xl font-mono font-semibold text-neutral-100 reveal-line"
        style={{ animationDelay: "150ms" }}
      >
        Projects
      </h1>

      <div className="space-y-4">
        {projects.map((p, index) => (
          <a
            key={p.title}
            href={p.link}
            target="_blank"
            rel="noreferrer"
            className="block border border-neutral-800 rounded-lg p-4 hover:border-emerald-400/50 transition-all hover:-translate-y-0.5 reveal-line"
            style={{ animationDelay: `${400 + index * 250}ms` }}
          >
            <h2 className="font-mono text-neutral-100">{p.title}</h2>
            <p className="text-neutral-400 text-sm mt-1">{p.description}</p>
            <p className="text-neutral-600 text-xs mt-2 font-mono">
              {p.tech.join(" · ")}
            </p>
          </a>
        ))}
      </div>
    </section>
  );
}
