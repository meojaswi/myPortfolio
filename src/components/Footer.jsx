const links = [
  //   { label: "x", href: "https://x.com/doer_one" },
  { label: "instagram", href: "https://instagram.com/me.ojaswi" },
  { label: "linkedin", href: "https://linkedin.com/in/krojaswi" },
  { label: "github", href: "https://github.com/meojaswi" },
  { label: "email", href: "mailto:contactojaswi4work@gmail.com" },
];

export default function Footer() {
  return (
    <footer className="border-t border-neutral-800 mt-2 mb-3 pt-4 flex gap-4 text-sm  ">
      {links.map((l) => {
        const isMail = l.href.startsWith("mailto:");
        return (
          <a
            className="border-b border-transparent hover:border-emerald-400/50 transition-colors"
            key={l.label}
            href={l.href}
            {...(!isMail && { target: "_blank", rel: "noreferrer" })}
          >
            {l.label}
          </a>
        );
      })}
    </footer>
  );
}
