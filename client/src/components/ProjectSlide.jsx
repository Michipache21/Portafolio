export default function ProjectSlide({ project, position, total, active }) {
  const { title, label, description, tags, links, image } = project;
  // La imagen enlaza al primer link del proyecto (campo "links" en profile.json).
  // Si todavía no hay link, la imagen se muestra sin enlace.
  const href = links[0]?.href;
  const img = <img className="slide-img" src={image.src} alt={image.alt} loading="lazy" width="1200" height="800" />;

  return (
    <article
      className="slide"
      role="group"
      aria-roledescription="diapositiva"
      aria-label={`${position} de ${total}: ${title}`}
      aria-hidden={!active}
      inert={active ? undefined : ''}
    >
      <div className="slide-card">
        <div className="slide-head">
          <span className="badge">{String(position).padStart(2, '0')}</span>
          <span className="slide-label">{label}</span>
        </div>
        <h3>{title}</h3>
        <p className="slide-desc">{description}</p>
        <ul className="slide-tags">
          {tags.map((t) => <li key={t}>{t}</li>)}
        </ul>
        {links.map((l) => (
          <a key={l.href} className="slide-link" href={l.href} target="_blank" rel="noopener noreferrer">
            <span className="slide-arrow" aria-hidden="true">↗</span>
            {l.label.replace(' →', '')}
          </a>
        ))}
      </div>
      {href ? (
        <a className="slide-media" href={href} target="_blank" rel="noopener noreferrer" aria-label={`Abrir ${title} en una pestaña nueva`}>
          {img}
        </a>
      ) : (
        <div className="slide-media">{img}</div>
      )}
    </article>
  );
}