export default function SectionTitle({ n, children }) {
  return (
    <h2 className="section-title">
      <span>{n}/</span> {children}
    </h2>
  );
}
