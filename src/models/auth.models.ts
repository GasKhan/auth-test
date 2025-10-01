import * as bcrypt from 'bcrypt';
import pool from '../config/database';
import { LoginData } from '../types/login.type';
import { UserData, UserDataRow } from '../types/user.type';
import { generateTokens, verifyRefreshToken } from '../services/jwt.service';
import {
  getRefreshToken,
  removeRefreshToken,
  storeRefreshToken,
} from '../services/token-storage.service';
import { RowDataPacket } from 'mysql2';

export const signin = async (loginData: LoginData, deviceId: string) => {
  try {
    const [rows, fields] = await pool.query<UserDataRow[]>(
      `SELECT * FROM users WHERE id = ?`,
      [loginData.id]
    );
    if (rows.length === 0) throw new Error('Incorrect request data');

    const userData = rows[0];

    const isSamePassword = await bcrypt.compare(
      loginData.password,
      userData.password
    );
    if (!isSamePassword) throw new Error('Incorrect request data');

    const tokens = generateTokens({ email: userData.email });
    await storeRefreshToken(loginData.id, deviceId, tokens.refreshToken);

    return tokens;
  } catch (err) {
    //TODO: use error handlers
    console.error(err);
    throw new Error('');
  }
};

export const refreshTokens = async (refreshToken: string, deviceId: string) => {
  try {
    const payload = verifyRefreshToken(refreshToken);
    const storedToken = await getRefreshToken(payload.sub || '', deviceId);
    //TODO: Error
    if (!storedToken || storedToken.refreshToken !== refreshToken)
      throw new Error('Invalid or expired refresh token');

    const tokens = generateTokens({ email: payload.email });
    await storeRefreshToken(payload.email, deviceId, tokens.refreshToken);

    return tokens;
  } catch (err) {
    console.error(err);
    throw new Error('');
  }
};

export const signup = async (userData: UserData, deviceId: string) => {
  try {
    const hashedPassword = bcrypt.hash(
      userData.password,
      process.env.SALT_OR_ROUNDS || 10
    );

    await pool.query(
      `INSERT INTO users ( name, email, password)
      VALUES(?,?,?)
      `,
      [userData.name, userData.email, hashedPassword]
    );

    const tokens = generateTokens({ email: userData.email });
    await storeRefreshToken(userData.email, deviceId, tokens.refreshToken);

    return tokens;
  } catch (err) {
    console.error(err);
    throw new Error('');
  }
};

export const logout = async (id: string, deviceId: string) => {
  try {
    await removeRefreshToken(id, deviceId);
  } catch (err) {
    console.error(err);
  }
};

export const getInfo = async (
  email: string
): Promise<RowDataPacket & { id: number }> => {
  try {
    const result = await pool.query<(RowDataPacket & { id: number })[]>(
      `SELECT id FROM users
      WHERE email = ?`,
      [email]
    );
    return result[0][0];
  } catch (err) {
    console.error(err);
    throw new Error('Error while gettig user info');
  }
};
