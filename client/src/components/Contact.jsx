import { useState } from 'react';
import SectionTitle from './SectionTitle.jsx';

const EMPTY = { name: '', email: '', message: '', website: '' };

function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [errors, setErrors] = useState({});

  const onChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  async function onSubmit(e) {
    e.preventDefault();
    setStatus('sending');
    setErrors({});
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      if (res.status === 400) {
        setErrors((await res.json()).errors ?? {});
        setStatus('idle');
        return;
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setValues(EMPTY);
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <label>Nombre
        <input name="name" value={values.name} onChange={onChange} autoComplete="name" required aria-invalid={!!errors.name} />
        {errors.name && <em role="alert">{errors.name}</em>}
      </label>
      <label>Correo
        <input name="email" type="email" value={values.email} onChange={onChange} autoComplete="email" required aria-invalid={!!errors.email} />
        {errors.email && <em role="alert">{errors.email}</em>}
      </label>
      <label>Mensaje
        <textarea name="message" rows="5" value={values.message} onChange={onChange} required aria-invalid={!!errors.message} />
        {errors.message && <em role="alert">{errors.message}</em>}
      </label>
      {/* Honeypot: los bots lo llenan, las personas no lo ven. */}
      <input className="hp" name="website" value={values.website} onChange={onChange} tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn btn-primary" disabled={status === 'sending'}>
        {status === 'sending' ? 'Enviando…' : 'Enviar mensaje'}
      </button>
      <p className="form-status" role="status">
        {status === 'sent' && 'Mensaje enviado. Te responderé pronto.'}
        {status === 'error' && 'No se pudo enviar. Escríbeme directamente a mi correo.'}
      </p>
    </form>
  );
}

export default function Contact({ person }) {
  const links = [
    { label: 'Correo', text: person.email, href: `mailto:${person.email}` },
    { label: 'GitHub', text: person.github.replace('https://', ''), href: person.github },
    { label: 'LinkedIn', text: person.linkedin.replace('https://', ''), href: person.linkedin },
    { label: 'CV', text: 'descargar PDF', href: person.cv },
  ];
  return (
    <section id="contacto" className="section two-col">
      <div>
        <SectionTitle n="07">Contacto</SectionTitle>
        <p className="muted">¿Buscas un perfil jr que una desarrollo y datos? Escríbeme.</p>
        <ul className="contact-links">
          {links.map((l) => (
            <li key={l.label}><a href={l.href}><span>{l.label}</span><span className="mono">{l.text}</span></a></li>
          ))}
        </ul>
      </div>
      <ContactForm />
    </section>
  );
}
