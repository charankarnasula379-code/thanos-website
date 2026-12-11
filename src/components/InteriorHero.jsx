export default function InteriorHero({ label, title, children, className = '' }) {
  return (
    <section className={`interior-hero ${className}`.trim()}>
      <div className="section-label">{label}</div>
      <h1>{title}</h1>
      {children ? <p>{children}</p> : null}
    </section>
  );
}
