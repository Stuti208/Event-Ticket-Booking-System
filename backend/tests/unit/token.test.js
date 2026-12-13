const jwt = require('jsonwebtoken');
const { signToken, verifyToken } = require('../../utils/token');

const SECRET = process.env.JWT_SECRET;

describe('token utility', () => {
  it('signs a token whose subject is the user id', () => {
    const token = signToken('abc123');
    expect(verifyToken(token).sub).toBe('abc123');
  });

  it('expires according to JWT_EXPIRES_IN (1h in tests)', () => {
    const { iat, exp } = verifyToken(signToken('abc123'));
    expect(exp - iat).toBe(3600);
  });

  it('rejects a token signed with a different secret', () => {
    const forged = jwt.sign({ sub: 'abc123' }, 'another-secret');
    expect(() => verifyToken(forged)).toThrow();
  });

  it('rejects an expired token', () => {
    const expired = jwt.sign({ sub: 'abc123' }, SECRET, { expiresIn: -10 });
    expect(() => verifyToken(expired)).toThrow(/expired/i);
  });

  it('rejects a tampered token', () => {
    const [header, , signature] = signToken('abc123').split('.');
    const fakePayload = Buffer.from(JSON.stringify({ sub: 'someone-else' })).toString('base64url');
    expect(() => verifyToken(`${header}.${fakePayload}.${signature}`)).toThrow();
  });

  it('rejects an unsigned token (alg: none attack)', () => {
    const unsigned = jwt.sign({ sub: 'abc123' }, '', { algorithm: 'none' });
    expect(() => verifyToken(unsigned)).toThrow();
  });
});