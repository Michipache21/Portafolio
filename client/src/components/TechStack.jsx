import SectionTitle from './SectionTitle.jsx';
import Icon from './Icon.jsx';

function Layers({ layers }) {
  return (
    <div className="layers" aria-label="Capas de una solución de extremo a extremo">
      {layers.map((l, i) => (
        <div key={l.name} className="layers-item">
          {i > 0 && <span className="layers-link" aria-hidden="true" />}
          <div className="layer">
            <span className="layer-node">{l.name}</span>
            <span className="layer-sub">{l.tools}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function TechStack({ layers, groups }) {
  return (
    <section id="stack" className="section">
      <SectionTitle n="04">Tecnologías</SectionTitle>
      <Layers layers={layers} />
      <div className="grid grid-300">
        {groups.map((g) => (
          <div key={g.title} className="card tech-group">
            <h3>{g.title}</h3>
            <ul>
              {g.items.map((t) => (
                <li key={t.name}>
                  <span className="tech-icon"><Icon name={t.icon ?? t.name} /></span>
                  <span>{t.name}</span>
                  {t.note && <small>{t.note}</small>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
