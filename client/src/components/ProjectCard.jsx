export default function ProjectCard({ project, index }) {
  const { title, label, description, tags, links } = project;
  return (
    <article className="card project">
      <header>
        <span className="badge">{String(index + 1).padStart(2, '0')}</span>
        <span className="project-label">{label}</span>
      </header>
      <h3>{title}</h3>
      <p>{description}</p>
      <ul className="tags">
        {tags.map((t) => <li key={t}>{t}</li>)}
      </ul>
      {links.length > 0 && (
        <div className="project-links">
          {links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
          ))}
        </div>
      )}
    </article>
  );
}
