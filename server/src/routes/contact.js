import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { validateContact } from '../services/contact.js';
import { saveMessage } from '../services/messages.js';

const router = Router();

router.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Demasiados mensajes. Intenta de nuevo en unos minutos.' },
  }),
);

router.post('/', async (req, res, next) => {
  try {
    const { errors, data } = validateContact(req.body);
    if (errors) return res.status(400).json({ errors });
    if (data.website) return res.status(204).end(); // honeypot: se ignora en silencio
    await saveMessage(data);
    res.status(201).json({ ok: true });
  } catch (err) {
    next(err);
  }
});

export default router;
