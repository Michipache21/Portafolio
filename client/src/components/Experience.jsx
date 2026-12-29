import SectionTitle from './SectionTitle.jsx';

export default function Experience({ jobs }) {
  return (
    <section id="experiencia" className="section">
      <SectionTitle n="03">Experiencia</SectionTitle>
      {jobs.map((job) => (
        <article key={job.role} className="card job">
          <header>
            <div>
              <h3>{job.role}</h3>
              <p className="job-org">{job.org}</p>
            </div>
            <span className="job-period">{job.period}</span>
          </header>
          <ul>{job.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
        </article>
      ))}
    </section>
  );
}
