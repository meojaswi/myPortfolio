import matter from "gray-matter";

const files = import.meta.glob("../posts/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

export const posts = Object.entries(files)
  .map(([path, raw]) => {
    const slug = path.split("/").pop().replace(".md", "");
    const { data, content } = matter(raw);
    return { slug, ...data, content };
  })
  .sort((a, b) => new Date(b.date) - new Date(a.date));

export const formatDate = (d) =>
  new Date(d).toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
