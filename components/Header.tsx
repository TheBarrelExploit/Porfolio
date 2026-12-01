import ThemeToggle from "./ThemeToggle";

const links = [
  { label: "Resultados", href: "#resultados" },
  { label: "Experiencia", href: "#experiencia" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Stack", href: "#stack" },
  { label: "Contacto", href: "#contacto" },
];

export default function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#top" className="brand">
          DR<span className="brand-full"> · Denuar Ramos</span>
        </a>
        <nav className="nav" aria-label="Secciones">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
