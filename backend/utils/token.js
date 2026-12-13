const jwt = require('jsonwebtoken');
const { jwtSecret, jwtExpiresIn } = require('../config/env');

const ALGORITHM = 'HS256';

/** @param {string|object} userId @returns {string} signed JWT carrying only the user id as `sub` */
const signToken = (userId) =>
  jwt.sign({ sub: String(userId) }, jwtSecret, { algorithm: ALGORITHM, expiresIn: jwtExpiresIn });

/** @param {string} token @returns {object} decoded payload; throws if invalid, tampered or expired */
const verifyToken = (token) => jwt.verify(token, jwtSecret, { algorithms: [ALGORITHM] });

module.exports = { signToken, verifyToken };