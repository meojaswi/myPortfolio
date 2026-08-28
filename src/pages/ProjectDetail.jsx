import { useParams, Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { projects } from "../utils/projects";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="space-y-4">
        <p className="text-neutral-500">Project not found.</p>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm border border-neutral-800 rounded-lg px-3 py-1.5 text-neutral-400 hover:text-neutral-100 hover:border-neutral-700 transition-colors"
        >
          ← Back to projects
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-3xl">
      {/* Back link */}
      <div className="reveal-line" style={{ animationDelay: "100ms" }}>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm border border-neutral-800 rounded-lg px-3 py-1.5 text-neutral-400 hover:text-neutral-100 hover:border-neutral-700 transition-colors"
        >
          ← Back to projects
        </Link>
      </div>

      {/* Header: Title + Status */}
      <div className="mt-8 reveal-line" style={{ animationDelay: "250ms" }}>
        <div className="flex items-center gap-3 flex-wrap">
          <h1 className="text-3xl sm:text-4xl font-semibold text-neutral-100">
            {project.title}
          </h1>
          {project.status && (
            <span className="text-xs px-2 py-0.5 rounded border border-emerald-500/40 text-emerald-400 bg-emerald-950/20 font-mono">
              {project.status}
            </span>
          )}
        </div>

        {/* Timeline / Date */}
        {project.timeline && (
          <p className="text-neutral-500 text-sm mt-2 font-mono">
            {project.timeline}
          </p>
        )}

        {/* Description / Summary */}
        {project.description && (
          <p className="text-neutral-300 text-base md:text-lg leading-relaxed mt-4">
            {project.description}
          </p>
        )}
      </div>

      {/* Metadata Section */}
      {(project.type || project.for || project.platform) && (
        <div className="reveal-line" style={{ animationDelay: "500ms" }}>
          <hr className="border-neutral-800/80 my-6" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 text-sm">
            {project.type && (
              <div className="flex gap-4">
                <span className="text-neutral-500 w-20 shrink-0 font-mono text-xs uppercase tracking-wider pt-0.5">
                  type
                </span>
                <span className="text-neutral-200">{project.type}</span>
              </div>
            )}
            {project.for && (
              <div className="flex gap-4">
                <span className="text-neutral-500 w-20 shrink-0 font-mono text-xs uppercase tracking-wider pt-0.5">
                  for
                </span>
                <span className="text-neutral-200">{project.for}</span>
              </div>
            )}
            {project.platform && (
              <div className="flex gap-4">
                <span className="text-neutral-500 w-20 shrink-0 font-mono text-xs uppercase tracking-wider pt-0.5">
                  platform
                </span>
                <span className="text-neutral-200">{project.platform}</span>
              </div>
            )}
            {project.tech && project.tech.length > 0 && (
              <div className="flex gap-4">
                <span className="text-neutral-500 w-20 shrink-0 font-mono text-xs uppercase tracking-wider pt-0.5">
                  stack
                </span>
                <span className="text-neutral-300 font-mono text-xs">
                  {project.tech.join(" · ")}
                </span>
              </div>
            )}
          </div>
          <hr className="border-neutral-800/80 my-6" />
        </div>
      )}

      {/* Markdown Body */}
      {project.content && (
        <div
          className="prose prose-invert prose-neutral max-w-none prose-headings:font-semibold prose-headings:text-neutral-100 prose-headings:text-xl prose-p:text-neutral-400 prose-li:text-neutral-300 prose-ul:list-disc prose-ul:pl-5 reveal-line"
          style={{ animationDelay: "750ms" }}
        >
          <ReactMarkdown>{project.content}</ReactMarkdown>
        </div>
      )}

      {/* Action Links */}
      {(project.live || project.github) && (
        <div
          className="mt-10 pt-6 border-t border-neutral-800 flex items-center gap-6 text-sm font-mono reveal-line"
          style={{ animationDelay: "950ms" }}
        >
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1 transition-colors underline-offset-4 hover:underline"
            >
              visit live ↗
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="text-neutral-400 hover:text-neutral-200 inline-flex items-center gap-1 transition-colors underline-offset-4 hover:underline"
            >
              source code ↗
            </a>
          )}
        </div>
      )}
    </article>
  );
}
