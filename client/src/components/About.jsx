import SectionTitle from './SectionTitle.jsx';
import UnmsmLogo from './UnmsmLogo.jsx';

export default function About({ text }) {
  return (
    <section id="sobre" className="section about-grid">
      <div className="about-body">
        <SectionTitle n="01">Sobre mí</SectionTitle>
        <p className="about">{text}</p>
      </div>
      <UnmsmLogo />
    </section>
  );
}