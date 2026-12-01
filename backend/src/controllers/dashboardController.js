const db = require('../config/db');

const getMetrics = async (_req, res, next) => {
  try {
    const q = `SELECT
      COALESCE(SUM(total_amount) FILTER (WHERE DATE(created_at) = CURRENT_DATE),0) AS today_sales,
      COALESCE(COUNT(*) FILTER (WHERE DATE(created_at) = CURRENT_DATE),0) AS today_orders,
      COALESCE(SUM(total_amount) FILTER (WHERE date_trunc('month', created_at) = date_trunc('month', CURRENT_DATE)),0) AS month_sales
      FROM orders`;
    const { rows } = await db.query(q);
    res.json(rows[0]);
  } catch (error) {
    next(error);
  }
};

module.exports = { getMetrics };
