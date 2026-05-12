const { Router } = require('express');
const db = require('../config/db');
const { authenticate } = require('../middleware/auth');

const router = Router();
router.get('/', authenticate, async (_req, res, next) => {
  try { const { rows } = await db.query('SELECT * FROM orders ORDER BY created_at DESC LIMIT 100'); res.json(rows); } catch (e) { next(e); }
});
module.exports = router;
