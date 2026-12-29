function CodeWindow({ code }) {
  return (
    <div className="code-window">
      <div className="code-bar" aria-hidden="true"><i /><i /><i className="on" /></div>
      <pre>
        <code>
          {'const '}<span className="tk-name">{code.name}</span>{' = {\n'}
          {code.fields.map(([key, value]) => (
            <span key={key}>
              {'  '}{key}{': '}
              {Array.isArray(value) ? (
                <>[{value.map((v, i) => (<span key={v}>{i > 0 && ', '}<span className="tk-str">"{v}"</span></span>))}]</>
              ) : typeof value === 'boolean' ? (
                <span className="tk-name">{String(value)}</span>
              ) : (
                <span className="tk-str">"{value}"</span>
              )}
              {',\n'}
            </span>
          ))}
          {'};'}
        </code>
      </pre>
    </div>
  );
}

export default function Hero({ person, hero, stats }) {
  return (
    <section className="hero" id="top">
      <div className="hero-text">
        <p className="status-line">● {person.location} · abierto a oportunidades</p>
        <p className="roles">{person.roles}</p>
        <h1>{hero.lead} <span>{hero.accent}</span>.</h1>
        <p className="lead">{hero.intro}</p>
        <div className="cta">
          <a className="btn btn-primary" href="#proyectos">Ver proyectos</a>
          <a className="btn btn-ghost" href={person.cv} download>Descargar CV</a>
        </div>
        <ul className="stats">
          {stats.map((s) => (
            <li key={s.label}><span>{s.value}</span>{s.label}</li>
          ))}
        </ul>
      </div>
      <CodeWindow code={hero.code} />
    </section>
  );
}
