import { jobs } from "@/lib/content";

export default function Experience() {
  return (
    <section id="experiencia" className="section" aria-labelledby="experiencia-title">
      <div className="container">
        <div className="section-grid">
          <p className="section-label" aria-hidden>
            <span>§ 02</span>Experiencia
          </p>
          <h2 id="experiencia-title" className="h2">
            Dónde he trabajado
          </h2>
        </div>

        {jobs.map((job) => (
          <article key={`${job.company}-${job.period}`} className="job">
            <p className="job-period mono muted">{job.period}</p>
            <div>
              <header className="job-head">
                <h3 className="h3">{job.role}</h3>
                <p className="job-company">
                  {job.company}
                  {job.detail && <span className="mono muted"> · {job.detail}</span>}
                </p>
              </header>
              {job.groups.map((g, i) => (
                <div key={g.title ?? i} className="job-group">
                  {g.title && <h4 className="job-group-title">{g.title}</h4>}
                  <ul className="dash-list">
                    {g.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              ))}
              {job.link && (
                <p style={{ marginTop: 16 }}>
                  <a href={job.link.href} target="_blank" rel="noopener noreferrer" className="link mono">
                    {job.link.label} ↗
                  </a>
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
