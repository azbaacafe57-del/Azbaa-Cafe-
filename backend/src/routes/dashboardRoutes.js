const { Router } = require('express');
const { authenticate } = require('../middleware/auth');
const { getMetrics } = require('../controllers/dashboardController');

const router = Router();
router.get('/metrics', authenticate, getMetrics);

module.exports = router;
