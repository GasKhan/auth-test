import { NextFunction, Request, Response } from 'express';
import {
  getInfo,
  logout,
  refreshTokens,
  signin,
  signup,
} from '../models/auth.models';

export const signinController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { loginData, deviceId } = req.body;
    const tokens = await signin(loginData, deviceId);

    res.cookie('refreshToken', tokens.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    return res.json({ accessToken: tokens.accessToken });
  } catch (err) {
    next(err);
  }
};

export const refreshController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { deviceId } = req.body;
    const tokens = await refreshTokens(req.cookies.refreshToken, deviceId);

    res.cookie('refreshToken', tokens.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    return res.json({ accessToken: tokens?.accessToken });
  } catch (err) {
    next(err);
  }
};

export const signupController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { userData, deviceId } = req.body;
    const tokens = await signup(userData, deviceId);

    res.cookie('refreshToken', tokens.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    return res.json({ accessToken: tokens.accessToken });
  } catch (err) {
    next(err);
  }
};

export const logoutController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id, deviceId } = req.body;
    await logout(id, deviceId);

    res.clearCookie('refreshToken');
    res.json({ message: 'Logged out successfully' });
  } catch (err) {
    next(err);
  }
};

export const getInfoController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { sub: email } = req.body;

    const id = await getInfo(email);
    if (!id) throw new Error('id wasnt found');

    res.send({ id });
  } catch (err) {
    next(err);
  }
};
