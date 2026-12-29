import { useEffect, useRef, useState } from 'react';
import SectionTitle from './SectionTitle.jsx';
import ProjectSlide from './ProjectSlide.jsx';

const INTERVAL_MS = 3000;

export default function Projects({ projects, more }) {
  const [index, setIndex] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [focusing, setFocusing] = useState(false);
  // Con "reducir movimiento" activado en el sistema, no hay avance automático.
  const [reduceMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const touchX = useRef(null);
  const total = projects.length;
  const go = (i) => setIndex((i + total) % total);

  // Avance automático cada 3 s; se detiene con el mouse encima o con foco de teclado.
  const playing = !reduceMotion && !hovering && !focusing;
  useEffect(() => {
    if (!playing) return undefined;
    const id = setTimeout(() => setIndex((i) => (i + 1) % total), INTERVAL_MS);
    return () => clearTimeout(id);
  }, [playing, index, total]);

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') go(index - 1);
    if (e.key === 'ArrowRight') go(index + 1);
  };
  const onTouchStart = (e) => { touchX.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
    touchX.current = null;
  };
  const onFocus = (e) => { if (e.target.matches(':focus-visible')) setFocusing(true); };
  const onBlur = (e) => { if (!e.currentTarget.contains(e.relatedTarget)) setFocusing(false); };

  return (
    <section id="proyectos" className="section">
      <SectionTitle n="02" center>Proyectos</SectionTitle>
      <div
        className="carousel"
        role="region"
        aria-roledescription="carrusel"
        aria-label="Proyectos destacados"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        onFocus={onFocus}
        onBlur={onBlur}
      >
        <div className="carousel-viewport">
          <div className="carousel-track" style={{ transform: `translateX(-${index * 100}%)` }}>
            {projects.map((p, i) => (
              <ProjectSlide key={p.title} project={p} position={i + 1} total={total} active={i === index} />
            ))}
          </div>
        </div>
        <p className="sr-only" aria-live={playing ? 'off' : 'polite'}>Proyecto {index + 1} de {total}: {projects[index].title}</p>
        <div className="carousel-controls">
          <div className="dots">
            {projects.map((p, i) => (
              <button
                key={p.title}
                type="button"
                className="dot"
                aria-label={`Ir al proyecto ${i + 1}: ${p.title}`}
                aria-current={i === index ? 'true' : undefined}
                onClick={() => go(i)}
              />
            ))}
          </div>
        </div>
      </div>
      <ul className="more">
        <li className="more-label">También</li>
        {more.map((m) => (
          <li key={m.title} className="pill"><b>{m.title}</b><span>{m.description}</span></li>
        ))}
      </ul>
    </section>
  );
}