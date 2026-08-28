import { Link } from "react-router-dom";
import { posts, formatDate } from "../utils/posts";

export default function Blogs() {
  return (
    <section className="space-y-6">
      <h1
        className="text-2xl font-mono font-semibold text-neutral-100 reveal-line"
        style={{ animationDelay: "150ms" }}
      >
        Blogs
      </h1>

      <div className="space-y-4">
        {posts.map((p, index) => (
          <Link
            key={p.slug}
            to={`/blogs/${p.slug}`}
            className="block border border-neutral-800 rounded-lg p-4 hover:border-emerald-400/50 transition-all hover:-translate-y-0.5 reveal-line"
            style={{ animationDelay: `${400 + index * 250}ms` }}
          >
            <h2 className="font-mono text-neutral-100 font-medium">
              {p.title}
            </h2>
            <p className="text-neutral-500 text-xs mt-2 font-mono">
              {formatDate(p.date)}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
