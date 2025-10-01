import { NextFunction, Request, Response } from 'express';
import jwt, { JwtPayload } from 'jsonwebtoken';

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!process.env.ACCESS_TOKEN_SECRET) {
      throw new Error(
        'ACCESS_TOKEN_SECRET is not defined in environment variables'
      );
    }

    const accessToken = req.headers['authorization']?.split(' ')[0];
    if (!accessToken) throw new Error('Access token wasnt provided');

    const decoded = jwt.verify(accessToken, process.env.ACCESS_TOKEN_SECRET);

    if (typeof decoded === 'string') {
      console.error('Unexpected string payload');
      throw new Error('Unexpected string payload');
    }

    req.body = { sub: decoded.sub };
    next();
  } catch (err) {
    console.error(err);
  }
};
