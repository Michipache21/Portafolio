import { useProfile } from './hooks/useProfile.js';
import { useTheme } from './hooks/useTheme.js';
import Decor from './components/Decor.jsx';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Projects from './components/Projects.jsx';
import Experience from './components/Experience.jsx';
import TechStack from './components/TechStack.jsx';
import Education from './components/Education.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

const SECTIONS = [
  { id: 'sobre', label: 'Sobre mí' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'experiencia', label: 'Experiencia' },
  { id: 'stack', label: 'Stack' },
  { id: 'formacion', label: 'Formación' },
  { id: 'contacto', label: 'Contacto' },
];

export default function App() {
  const { data, error, loading } = useProfile();
  const { theme, toggle } = useTheme();

  if (loading) return <p className="status">Cargando portafolio…</p>;
  if (error || !data) {
    return <p className="status">No se pudo cargar el perfil. Revisa que el servidor esté activo y recarga la página.</p>;
  }

  return (
    <div className="page">
      <Decor />
      <Nav sections={SECTIONS} theme={theme} onToggleTheme={toggle} />
      <main className="content">
        <Hero person={data.person} hero={data.hero} stats={data.stats} />
        <About text={data.about} />
        <Projects projects={data.projects} more={data.moreProjects} />
        <Experience jobs={data.experience} />
        <TechStack layers={data.layers} groups={data.stack} />
        <Education education={data.education} aspirations={data.aspirations} languages={data.languages} />
        <Contact person={data.person} />
      </main>
      <Footer person={data.person} />
    </div>
  );
}