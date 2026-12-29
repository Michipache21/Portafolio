// Círculos decorativos del fondo. Posiciones en % para que escalen con la altura de la página.
const SHAPES = [
  { top: '-180px', right: '-180px', size: 560, kind: 'ring' },
  { top: '-80px', right: '-80px', size: 360, kind: 'ring-purple' },
  { top: '11%', left: '-150px', size: 300, kind: 'fill-purple' },
  { top: '7%', right: '38%', size: 16, kind: 'dot-green' },
  { top: '18%', right: '7%', size: 150, kind: 'ring-green' },
  { top: '30%', left: '-300px', size: 620, kind: 'ring' },
  { top: '33%', left: '-90px', size: 220, kind: 'ring-purple' },
  { top: '46%', right: '-160px', size: 420, kind: 'fill-green' },
  { top: '55%', left: '12%', size: 12, kind: 'dot-purple' },
  { top: '68%', right: '-220px', size: 560, kind: 'ring' },
  { top: '76%', left: '-120px', size: 260, kind: 'fill-purple' },
  { top: '90%', right: '10%', size: 110, kind: 'ring-purple' },
];

export default function Decor() {
  return (
    <div className="decor" aria-hidden="true">
      {SHAPES.map(({ size, kind, ...pos }, i) => (
        <span key={i} className={`decor-${kind}`} style={{ ...pos, width: size, height: size }} />
      ))}
    </div>
  );
}
