import { Request, Response } from 'express';
import { logout, refreshTokens, signin, signup } from '../models/auth.models';

export const signinController = async (req: Request, res: Response) => {
  const { loginData, deviceId } = req.body;
  const tokens = await signin(loginData, deviceId);

  res.cookie('refreshToken', tokens.refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
  return res.json({ accessToken: tokens.accessToken });
};

export const refreshController = async (req: Request, res: Response) => {
  const { deviceId } = req.body;
  const tokens = await refreshTokens(req.cookies.refreshToken, deviceId);

  res.cookie('refreshToken', tokens.refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
  return res.json({ accessToken: tokens?.accessToken });
};

export const signupController = async (req: Request, res: Response) => {
  const { userData, deviceId } = req.body;
  const tokens = await signup(userData, deviceId);

  res.cookie('refreshToken', tokens.refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
  return res.json({ accessToken: tokens.accessToken });
};

export const logoutController = async (req: Request, res: Response) => {
  const { id, deviceId } = req.body;
  await logout(id, deviceId);

  res.clearCookie('refreshToken');
  res.json({ message: 'Logged out successfully' });
};
