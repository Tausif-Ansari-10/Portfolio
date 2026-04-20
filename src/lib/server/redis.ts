import { Redis } from '@upstash/redis';

function cleanEnvValue(value?: string) {
  return value?.trim().replace(/^['"]|['"]$/g, '') ?? '';
}

let redisClient: Redis | null = null;

export function hasRedisConfig() {
  return Boolean(
    cleanEnvValue(process.env.UPSTASH_REDIS_REST_URL) &&
      cleanEnvValue(process.env.UPSTASH_REDIS_REST_TOKEN)
  );
}

export function getRedis() {
  const url = cleanEnvValue(process.env.UPSTASH_REDIS_REST_URL);
  const token = cleanEnvValue(process.env.UPSTASH_REDIS_REST_TOKEN);

  if (!url || !token) {
    return null;
  }

  if (!redisClient) {
    redisClient = new Redis({ url, token });
  }

  return redisClient;
}
