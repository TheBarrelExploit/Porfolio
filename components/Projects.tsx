import Section from "./Section";
import GitHubActivity from "./GitHubActivity";
import { projects } from "@/lib/content";

export default function Projects() {
  return (
    <Section id="proyectos" number="03" label="Proyectos" title="Proyectos seleccionados">
      {projects.map((p) => (
        <article key={p.title} className="project">
          <div className="project-head">
            <h3 className="h3">{p.title}</h3>
            <span className="mono muted">
              {p.kind} · {p.period}
            </span>
          </div>
          <p className="project-summary">{p.summary}</p>

          {p.metrics && (
            <dl className="project-metrics">
              {p.metrics.map((m) => (
                <div key={m.label}>
                  <dt className="mono muted">{m.label}</dt>
                  <dd>
                    <strong>{m.value}</strong>
                  </dd>
                </div>
              ))}
            </dl>
          )}

          <div className="project-foot">
            <ul className="inline-list mono muted" aria-label="Tecnologías">
              {p.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            {(p.repo || p.demo) && (
              <div className="project-links mono">
                {p.repo && (
                  <a href={p.repo} target="_blank" rel="noopener noreferrer" className="link">
                    Código ↗
                  </a>
                )}
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noopener noreferrer" className="link">
                    Demo en vivo ↗
                  </a>
                )}
              </div>
            )}
          </div>
        </article>
      ))}

      <GitHubActivity />
    </Section>
  );
}
