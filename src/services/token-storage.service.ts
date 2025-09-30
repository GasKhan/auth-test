import { verify } from 'crypto';
import redis from 'redis';

const redisClient = redis.createClient();

export const storeRefreshToken = async (
  id: string,
  deviceId: string,
  refreshToken: string
) => {
  const key = generateKey(id, deviceId);
  await redisClient.hSet(key, {
    token: refreshToken,
  });
};

export const getRefreshToken = async (id: string, deviceId: string) => {
  const key = generateKey(id, deviceId);
  return await redisClient.hGetAll(key);
};

export const removeRefreshToken = async (id: string, deviceId: string) => {
  const key = generateKey(id, deviceId);
  return await redisClient.del(key);
};

const generateKey = (id: string, deviceId: string) => {
  return `${id}_${deviceId}`;
};
