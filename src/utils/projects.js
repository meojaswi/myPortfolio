import matter from "gray-matter";

const files = import.meta.glob("../projects/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

export const projects = Object.entries(files)
  .map(([path, raw]) => {
    const slug = path.split("/").pop().replace(".md", "");
    const { data, content } = matter(raw);
    return { slug, ...data, content };
  })
  .sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity));
