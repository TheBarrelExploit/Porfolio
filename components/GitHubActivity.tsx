import { IconStar } from "@tabler/icons-react";
import { profile } from "@/lib/content";

interface Repo {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
  archived: boolean;
}

// Repos que no se muestran en la franja (en minúsculas).
const HIDDEN = new Set([profile.githubUser.toLowerCase(), "porfolio", "arkive","ml-zoomcamp-2025-"]);

async function getRecentRepos(): Promise<Repo[] | null> {
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  // Opcional: con un token sube el límite de 60 a 5.000 peticiones/hora.
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

  try {
    const res = await fetch(
      `https://api.github.com/users/${profile.githubUser}/repos?sort=pushed&per_page=20`,
      { headers, next: { revalidate: 3600 } },
    );
    if (!res.ok) return null;
    const repos: Repo[] = await res.json();
    return repos
      .filter((r) => !r.fork && !r.archived && !HIDDEN.has(r.name.toLowerCase()))
      .slice(0, 6);
  } catch {
    return null;
  }
}

const dateFmt = new Intl.DateTimeFormat("es-CO", { month: "short", year: "numeric" });

export default async function GitHubActivity() {
  const repos = await getRecentRepos();

  return (
    <div>
      <h3 className="subhead">
        Actividad reciente en GitHub{" "}
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="link">
          @{profile.githubUser} ↗
        </a>
      </h3>

      {repos && repos.length > 0 ? (
        <div className="repos">
          {repos.map((r) => (
            <a key={r.name} href={r.html_url} target="_blank" rel="noopener noreferrer" className="repo">
              <span className="repo-name">{r.name}</span>
              {r.description && <span className="repo-desc">{r.description}</span>}
              <span className="repo-meta mono muted">
                {r.language && <span>{r.language}</span>}
                {r.stargazers_count > 0 && (
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                    <IconStar size={13} stroke={1.5} aria-label="estrellas" />
                    {r.stargazers_count}
                  </span>
                )}
                <span>
                  actualizado <time dateTime={r.pushed_at}>{dateFmt.format(new Date(r.pushed_at))}</time>
                </span>
              </span>
            </a>
          ))}
        </div>
      ) : (
        <p className="muted">
          No se pudo cargar la actividad ahora mismo. Mira todos los repositorios en{" "}
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="link">
            GitHub
          </a>
          .
        </p>
      )}
    </div>
  );
}
