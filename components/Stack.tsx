import Section from "./Section";
import { education, stack } from "@/lib/content";

export default function Stack() {
  return (
    <Section id="stack" number="04" label="Stack" title="Herramientas y formación">
      <dl>
        {stack.map((s) => (
          <div key={s.area} className="dl-row">
            <dt>{s.area}</dt>
            <dd>{s.items.join(" · ")}</dd>
          </div>
        ))}
      </dl>

      <h3 className="subhead">Formación</h3>
      <dl>
        {education.map((e) => (
          <div key={e.title} className="dl-row">
            <dt>{e.period}</dt>
            <dd>
              <span style={{ color: "var(--text)" }}>{e.title}</span>
              <br />
              <span className="mono muted">{e.place}</span>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
