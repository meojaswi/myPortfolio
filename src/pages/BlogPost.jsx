import { useParams, Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { posts, formatDate } from "../utils/posts";

export default function BlogPost() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);

  if (!post) return <p className="text-neutral-500">Post not found.</p>;

  const meta = [
    post.category,
    post.author && `by ${post.author}`,
    post.updated && `updated ${formatDate(post.updated)}`,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <article className="max-w-3xl">
      <div className="reveal-line" style={{ animationDelay: "100ms" }}>
        <Link
          to="/blogs"
          className="inline-flex items-center gap-2 text-sm border border-neutral-800 rounded-lg px-3 py-1.5 text-neutral-400 hover:text-neutral-100 hover:border-neutral-700 transition-colors"
        >
          ← Back to all blogs
        </Link>
      </div>

      <h1
        className="text-3xl sm:text-4xl font-semibold text-neutral-100 mt-8 mb-3 reveal-line"
        style={{ animationDelay: "350ms" }}
      >
        {post.title}
      </h1>

      <p
        className="text-neutral-500 mb-1 font-mono text-sm reveal-line"
        style={{ animationDelay: "600ms" }}
      >
        {formatDate(post.date)}
      </p>

      {meta && (
        <p
          className="text-neutral-600 text-sm mb-8 font-mono reveal-line"
          style={{ animationDelay: "850ms" }}
        >
          {meta}
        </p>
      )}

      <div
        className="prose prose-invert prose-neutral max-w-none reveal-line"
        style={{ animationDelay: "1100ms" }}
      >
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>
    </article>
  );
}
