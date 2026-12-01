import Section from "./Section";
import { profile } from "@/lib/content";

export default function Contact() {
  return (
    <>
      <Section id="contacto" number="05" label="Contacto" title="¿Hablamos?">
        <p className="prose" style={{ color: "var(--text-2)" }}>
          Estoy abierto a nuevos roles en ciencia de datos, ML e IA generativa, remotos o en Bogotá.
          La forma más rápida de contactarme es por correo.
        </p>
        <a href={`mailto:${profile.email}`} className="contact-email link">
          {profile.email}
        </a>
        <ul className="inline-list mono">
          <li>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="link">
              LinkedIn ↗
            </a>
          </li>
          <li>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="link">
              GitHub ↗
            </a>
          </li>
          <li>
            <a href={profile.cv} target="_blank" rel="noopener noreferrer" className="link">
              CV en PDF ↗
            </a>
          </li>
        </ul>
      </Section>
      <footer className="footer">
        <div className="container mono muted">
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </div>
      </footer>
    </>
  );
}
