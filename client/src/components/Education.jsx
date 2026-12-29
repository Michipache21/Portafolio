import SectionTitle from './SectionTitle.jsx';

export default function Education({ education, aspirations, languages }) {
  return (
    <section id="formacion" className="section two-col">
      <div>
        <SectionTitle n="05">Formación</SectionTitle>
        <ol className="timeline">
          {education.map((e, i) => (
            <li key={e.title}>
              <span className="badge badge-ring">{String(i + 1).padStart(2, '0')}</span>
              <div><b>{e.title}</b><span>{e.detail}</span></div>
            </li>
          ))}
        </ol>
        <p className="muted">Idiomas: {languages}</p>
      </div>
      <div>
        <SectionTitle n="06">Aspiraciones</SectionTitle>
        <ul className="aspirations">
          {aspirations.map((a) => <li key={a}>{a}</li>)}
        </ul>
      </div>
    </section>
  );
}
