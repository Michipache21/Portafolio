import test from 'node:test';
import assert from 'node:assert/strict';
import { validateContact } from '../src/services/contact.js';

test('acepta un mensaje válido', () => {
  const { errors, data } = validateContact({ name: 'Ana', email: 'ana@correo.com', message: 'Hola, me interesa tu perfil.' });
  assert.equal(errors, undefined);
  assert.equal(data.name, 'Ana');
});

test('rechaza campos inválidos', () => {
  const { errors } = validateContact({ name: '', email: 'no-es-correo', message: 'corto' });
  assert.deepEqual(Object.keys(errors).sort(), ['email', 'message', 'name']);
});
