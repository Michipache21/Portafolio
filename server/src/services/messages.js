import { appendFile, mkdir } from 'node:fs/promises';

const FILE = new URL('../../data/messages.jsonl', import.meta.url);

// Guarda cada mensaje como una línea JSON. Cambia esta función por un envío de
// correo (Resend, Nodemailer) o por una tabla en Supabase cuando lo necesites.
export async function saveMessage({ name, email, message }) {
  await mkdir(new URL('./', FILE), { recursive: true });
  const line = JSON.stringify({ name, email, message, at: new Date().toISOString() });
  await appendFile(FILE, `${line}\n`);
}
