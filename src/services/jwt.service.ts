import jwt, { JwtPayload } from 'jsonwebtoken';
import { Tokens } from '../types/token.type';
import { StringValue } from 'ms';

export const generateTokens = (payload: { email: string }): Tokens => {
  const accessToken = generateAccessToken(payload);
  const refreshToken = generateRefreshToken(payload);

  return { accessToken, refreshToken };
};

const generateAccessToken = (payload: { email: string }) => {
  if (!process.env.ACCESS_TOKEN_SECRET) {
    throw new Error(
      'ACCESS_TOKEN_SECRET is not defined in environment variables'
    );
  }
  return jwt.sign({ sub: payload.email }, process.env.ACCESS_TOKEN_SECRET, {
    expiresIn: process.env.ACCESS_TOKEN_EXPIRATION as StringValue,
  });
};

const generateRefreshToken = (payload: { email: string }) => {
  if (!process.env.REFRESH_TOKEN_SECRET) {
    throw new Error(
      'REFRESH_TOKEN_SECRET is not defined in environment variables'
    );
  }
  return jwt.sign({ sub: payload.email }, process.env.REFRESH_TOKEN_SECRET, {
    expiresIn: process.env.REFRESH_TOKEN_EXPIRATION as StringValue,
  });
};

export const verifyRefreshToken = (refreshToken: string) => {
  if (!process.env.REFRESH_TOKEN_SECRET) {
    throw new Error(
      'REFRESH_TOKEN_SECRET is not defined in environment variables'
    );
  }
  const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);
  if (typeof decoded === 'string') {
    console.error('Unexpected string payload');
    throw new Error('Unexpected string payload');
  }
  return decoded as JwtPayload;
};
