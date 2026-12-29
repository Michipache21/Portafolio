const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Devuelve { errors } si hay problemas, o { data } con los campos limpios.
export function validateContact(body = {}) {
  const data = {
    name: String(body.name ?? '').trim(),
    email: String(body.email ?? '').trim(),
    message: String(body.message ?? '').trim(),
    website: String(body.website ?? ''),
  };
  const errors = {};
  if (data.name.length < 2 || data.name.length > 80) errors.name = 'Escribe tu nombre (2 a 80 caracteres).';
  if (!EMAIL.test(data.email) || data.email.length > 120) errors.email = 'Escribe un correo válido.';
  if (data.message.length < 10 || data.message.length > 2000) errors.message = 'El mensaje debe tener entre 10 y 2000 caracteres.';
  return Object.keys(errors).length ? { errors } : { data };
}
