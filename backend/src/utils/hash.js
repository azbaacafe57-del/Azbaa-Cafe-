const bcrypt = require('bcryptjs');

const hashPassword = (password) => bcrypt.hash(password, Number(process.env.BCRYPT_SALT_ROUNDS || 12));
const comparePassword = (password, hash) => bcrypt.compare(password, hash);

module.exports = { hashPassword, comparePassword };
