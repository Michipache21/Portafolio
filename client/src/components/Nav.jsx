import ThemeToggle from './ThemeToggle.jsx';

export default function Nav({ sections, theme, onToggleTheme }) {
  return (
    <nav className="nav" aria-label="Principal">
      <a className="nav-logo" href="#top">~/ricardo.dev</a>
      <div className="nav-links">
        {sections.map((s) => (
          <a key={s.id} href={`#${s.id}`}>{s.label}</a>
        ))}
      </div>
      <ThemeToggle theme={theme} onToggle={onToggleTheme} />
    </nav>
  );
}