const { Router } = require('express');
const authRoutes = require('./authRoutes');
const dashboardRoutes = require('./dashboardRoutes');
const menuRoutes = require('./menuRoutes');
const orderRoutes = require('./orderRoutes');

const router = Router();
router.use('/auth', authRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/menu', menuRoutes);
router.use('/orders', orderRoutes);

module.exports = router;
