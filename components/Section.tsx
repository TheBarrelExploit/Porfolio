export default function Section({
  id,
  number,
  label,
  title,
  children,
}: {
  id: string;
  number: string;
  label: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <div className="container section-grid">
        <p className="section-label" aria-hidden>
          <span>§ {number}</span>
          {label}
        </p>
        <div>
          <h2 id={`${id}-title`} className="h2">
            {title}
          </h2>
          {children}
        </div>
      </div>
    </section>
  );
}
