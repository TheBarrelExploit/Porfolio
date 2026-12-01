import Section from "./Section";
import { results } from "@/lib/content";

export default function Results() {
  return (
    <Section id="resultados" number="01" label="Resultados" title="Lo que he medido">
      <div className="results" role="list">
        {results.map((r) => (
          <div key={r.label} className="result" role="listitem">
            <div className={`result-value${r.delta ? " delta" : ""}`}>{r.value}</div>
            <div>
              <span className="result-label">{r.label}</span>
              <span className="result-context mono muted">{r.context}</span>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
