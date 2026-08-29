import { FaEnvelope, FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";

const links = [
  //   { label: "x", href: "https://x.com/doer_one",icon:FaX },
  {
    label: "instagram",
    href: "https://instagram.com/me.ojaswi",
    icon: <FaInstagram />,
  },
  {
    label: "linkedin",
    href: "https://linkedin.com/in/krojaswi",
    icon: <FaLinkedin />,
  },
  { label: "github", href: "https://github.com/meojaswi", icon: <FaGithub /> },
  {
    label: "email",
    href: "mailto:contactojaswi4work@gmail.com",
    icon: <FaEnvelope />,
  },
];

export default function Footer() {
  return (
    <footer className="fixed bottom-0 left-0 w-full border-t border-neutral-800 
bg-neutral-950/80 backdrop-blur-sm px-4 py-4 flex justify-end gap-4 text-sm ">
      {links.map((l) => {
        const isMail = l.href.startsWith("mailto:");
        return (
          <a
            className="border-b border-transparent hover:border-emerald-400/50 transition-colors flex items-center gap-1.5"
            key={l.label}
            href={l.href}
            {...(!isMail && { target: "_blank", rel: "noreferrer" })}
          >
            {l.icon}
            <span>{l.label}</span>
          </a>
        );
      })}
    </footer>
  );
}
