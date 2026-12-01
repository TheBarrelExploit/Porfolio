import Image from "next/image";
import { IconBrandGithub, IconFileDownload, IconMail } from "@tabler/icons-react";
import { profile } from "@/lib/content";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="hero-meta">
          <Image
            src="/foto.png"
            alt={`Foto de ${profile.name}`}
            width={72}
            height={72}
            className="hero-photo"
            priority
          />
          <div className="mono">
            <div style={{ color: "var(--text)" }}>{profile.name}</div>
            <div className="muted">
              {profile.role} · {profile.location}
            </div>
          </div>
        </div>

        <h1 className="hero-title">
          Construyo agentes de IA y modelos que llegan a producción, <em>y mido si funcionan.</em>
        </h1>

        <p className="hero-lead">
          Ingeniero electrónico con más de 2 años en ciencia de datos, machine learning e IA
          generativa. En HEWTEC trabajo en agentes de voz en tiempo real, RAG híbrido y visión por
          computador sobre Kubernetes, desde los datos hasta el despliegue.
        </p>

        <div className="hero-actions">
          <a href={profile.cv} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            <IconFileDownload size={16} stroke={1.5} aria-hidden />
            Ver CV (PDF)
          </a>
          <a href={`mailto:${profile.email}`} className="btn">
            <IconMail size={16} stroke={1.5} aria-hidden />
            Escribirme
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn">
            <IconBrandGithub size={16} stroke={1.5} aria-hidden />
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
