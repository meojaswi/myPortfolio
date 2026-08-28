import { Link } from "react-router-dom";
import { projects } from "../utils/projects";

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
          <Link
            key={p.slug}
            to={`/projects/${p.slug}`}
            className="block border border-neutral-800 rounded-lg p-4 hover:border-emerald-400/50 transition-all hover:-translate-y-0.5 reveal-line group"
            style={{ animationDelay: `${400 + index * 250}ms` }}
          >
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <h2 className="font-mono text-neutral-100 group-hover:text-emerald-400 transition-colors font-medium">
                {p.title}
              </h2>
              {p.status && (
                <span className="text-xs px-2 py-0.5 rounded border border-emerald-500/40 text-emerald-400 bg-emerald-950/20 font-mono">
                  {p.status}
                </span>
              )}
            </div>
            <p className="text-neutral-400 text-sm mt-1.5">{p.description}</p>
            {p.tech && p.tech.length > 0 && (
              <p className="text-neutral-600 text-xs mt-2.5 font-mono">
                {p.tech.join(" · ")}
              </p>
            )}
          </Link>
        ))}
      </div>
    </section>
  );
}
