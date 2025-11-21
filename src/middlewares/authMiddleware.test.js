const jwt = require('jsonwebtoken');
const authenticateJWT = require('./authMiddleware');

describe('JWT Authentication Middleware', () => {
  let req, res, next;

  beforeEach(() => {
    req = { headers: {} };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
    next = jest.fn();
  });

  it('should return 401 if Authorization header is missing', () => {
    authenticateJWT(req, res, next);
    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({ message: 'Authorization header missing' });
  });

  it('should return 403 if token is invalid', () => {
    req.headers.authorization = 'Bearer invalidtoken';
    jwt.verify = jest.fn((token, secret, callback) => callback(new Error('Invalid token'), null));

    authenticateJWT(req, res, next);
    expect(res.status).toHaveBeenCalledWith(403);
    expect(res.json).toHaveBeenCalledWith({ message: 'Invalid or expired token' });
  });

  it('should call next() and attach user if token is valid', () => {
    const fakeUser = { id: 1, name: 'John Doe' };
    req.headers.authorization = 'Bearer validtoken';
    jwt.verify = jest.fn((token, secret, callback) => callback(null, fakeUser));

    authenticateJWT(req, res, next);
    expect(req.user).toEqual(fakeUser);
    expect(next).toHaveBeenCalled();
  });
});
