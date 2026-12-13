module.exports = {
  testEnvironment: 'node',
  setupFiles: ['<rootDir>/tests/setup/env.js'],        
  setupFilesAfterEnv: ['<rootDir>/tests/setup/db.js'], 
  collectCoverageFrom: ['src/**/*.js', '!src/server.js'],
  testTimeout: 30000, 
};