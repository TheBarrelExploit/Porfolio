"use client";

import { IconMoon, IconSun } from "@tabler/icons-react";

function currentTheme(): "light" | "dark" {
  const set = document.documentElement.dataset.theme;
  if (set === "light" || set === "dark") return set;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export default function ThemeToggle() {
  const toggle = () => {
    const next = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };

  return (
    <button type="button" className="theme-toggle" onClick={toggle} aria-label="Cambiar tema claro u oscuro">
      {/* El CSS muestra el ícono que corresponde al tema activo (ver globals.css) */}
      <IconSun size={16} stroke={1.5} className="icon-sun" aria-hidden />
      <IconMoon size={16} stroke={1.5} className="icon-moon" aria-hidden />
    </button>
  );
}
