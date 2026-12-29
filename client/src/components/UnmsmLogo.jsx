import { useState } from 'react';

// Muestra /unmsm-logo.png (ponlo en client/public/). Mientras el archivo no exista,
// se ve una insignia circular con las siglas.
export default function UnmsmLogo() {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return <span className="unmsm-fallback" role="img" aria-label="Universidad Nacional Mayor de San Marcos">UNMSM</span>;
  }
  return (
    <img
      className="unmsm-logo"
      src="/unmsm-logo.png"
      alt="Logo de la Universidad Nacional Mayor de San Marcos"
      onError={() => setFailed(true)}
    />
  );
}