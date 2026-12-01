const jwt = require('jsonwebtoken');
const db = require('../config/db');
const { comparePassword } = require('../utils/hash');

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const { rows } = await db.query('SELECT id, full_name, email, password_hash, role FROM users WHERE email = $1', [email]);
    const user = rows[0];
    if (!user || !(await comparePassword(password, user.password_hash))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    const accessToken = jwt.sign({ sub: user.id, role: user.role, email: user.email }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || '8h'
    });
    return res.json({ accessToken, user: { id: user.id, name: user.full_name, email: user.email, role: user.role } });
  } catch (error) {
    return next(error);
  }
};

module.exports = { login };
