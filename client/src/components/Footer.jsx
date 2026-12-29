export default function Footer({ person }) {
  return <footer className="footer">© {new Date().getFullYear()} {person.name} · {person.location}</footer>;
}
