import { Link } from "react-router-dom";
import { posts, formatDate } from "../utils/posts";

export default function Blogs() {
  return (
    <section className="space-y-4">
      {posts.map((p) => (
        <Link
          key={p.slug}
          to={`/blogs/${p.slug}`}
          className="block border border-neutral-800 rounded-lg p-4 hover:border-emerald-400/50 transition-colors"
        >
          <h2 className="font-mono text-neutral-100">{p.title}</h2>
          <p className="text-neutral-600 text-xs mt-2">{formatDate(p.date)}</p>
        </Link>
      ))}
    </section>
  );
}
