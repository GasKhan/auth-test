import { DatabaseError } from '../errors/custom-errors';
import db from '../config/database';

export const storeRefreshToken = async (
  id: string,
  deviceId: string,
  refreshToken: string
): Promise<void> => {
  try {
    await db.query(
      `INSERT INTO refresh_tokens (user_id, device_id, refresh_token, expires_at)
       VALUES (?, ?, ?, DATE_ADD(NOW(), INTERVAL 7 DAY))
       ON DUPLICATE KEY UPDATE 
       refresh_token = VALUES(refresh_token),
       expires_at = VALUES(expires_at)`,
      [id, deviceId, refreshToken]
    );
  } catch (error) {
    console.error('Error storing refresh token:', error);
    throw new DatabaseError('Failed to store refresh token');
  }
};

export const getRefreshToken = async (id: string, deviceId: string) => {
  try {
    const [rows] = await db.query<any[]>(
      `SELECT refresh_token, expires_at
       FROM refresh_tokens
       WHERE user_id = ? AND device_id = ? AND expires_at > NOW()`,
      [id, deviceId]
    );
    
    return rows[0] ? { refreshToken: rows[0].refresh_token } : null;
  } catch (error) {
    console.error('Error getting refresh token:', error);
    throw new DatabaseError('Failed to get refresh token');
  }
};

export const removeRefreshToken = async (id: string, deviceId: string): Promise<void> => {
  try {
    await db.query(
      'DELETE FROM refresh_tokens WHERE user_id = ? AND device_id = ?',
      [id, deviceId]
    );
  } catch (error) {
    console.error('Error removing refresh token:', error);
    throw new DatabaseError('Failed to remove refresh token');
  }
};
