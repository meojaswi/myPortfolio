import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "home", key: "h" },
  { to: "/blogs", label: "blog", key: "b" },
  { to: "/projects", label: "projects", key: "p" },
];

export default function Navbar() {
  return (
    <nav className="border-b border-neutral-800">
      <div className="max-w-5xl mx-auto px-6 py-4 flex gap-6 ">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.to === "/"}
            className={({ isActive }) =>
              `text-sm transition-colors ${isActive ? "text-neutral-100 font-medium" : "text-neutral-500 hover:text-neutral-200"}`
            }
          >
            <span className="text-neutral-600 font-mono">[{l.key}]</span>{" "}
            {l.label}
            
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
