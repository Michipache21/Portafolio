import { readFile } from 'node:fs/promises';
import { Router } from 'express';

const profile = JSON.parse(await readFile(new URL('../data/profile.json', import.meta.url), 'utf8'));

const router = Router();
router.get('/', (_req, res) => res.json(profile));

export default router;
