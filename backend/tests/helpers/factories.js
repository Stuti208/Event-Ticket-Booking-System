const bcrypt = require('bcryptjs');
const User = require('../../models/User');

const DEFAULT_PASSWORD = 'Password123';

const createUser = async ({ password = DEFAULT_PASSWORD, ...overrides } = {}) => {
  const passwordHash = await bcrypt.hash(password, 4);
  const user = await User.create({
    name: 'Test User',
    email: 'user@example.com',
    role: 'user',
    ...overrides,
    passwordHash,
  });
  return { user, password };
};

module.exports = { createUser, DEFAULT_PASSWORD };