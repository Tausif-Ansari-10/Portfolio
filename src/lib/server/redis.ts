import { Redis } from '@upstash/redis';

function cleanEnvValue(value?: string): string {
  return value?.trim().replace(/^['"]|['"]$/g, '') ?? '';
}

function normalizeRedisUrl(url: string): string {
  const clean = cleanEnvValue(url);
  if (!clean) return '';
  if (clean.startsWith('http://') || clean.startsWith('https://')) {
    return clean.replace(/\/$/, '');
  }
  return `https://${clean.replace(/\/$/, '')}`;
}

let redisClient: Redis | null = null;
let redisInitialized = false;

// Resilient in-memory counter starting at 0
let localFallbackViews = 0;
const localVisitedSet = new Set<string>();

const REDIS_VIEWS_KEY = 'portfolio:views';
const REDIS_VISITORS_SET = 'portfolio:unique_visitors';

export function getRedisCredentials() {
  const rawUrl = process.env.UPSTASH_REDIS_REST_URL;
  const rawToken = process.env.UPSTASH_REDIS_REST_TOKEN;
  const url = normalizeRedisUrl(rawUrl || '');
  const token = cleanEnvValue(rawToken);

  return {
    url,
    token,
    hasConfig: Boolean(url && token),
    rawUrl,
  };
}

export function hasRedisConfig(): boolean {
  return getRedisCredentials().hasConfig;
}

export function getRedis(): Redis | null {
  const { url, token, hasConfig } = getRedisCredentials();

  if (!hasConfig) {
    return null;
  }

  if (!redisClient && !redisInitialized) {
    try {
      redisClient = new Redis({
        url,
        token,
        automaticDeserialization: true,
      });
      redisInitialized = true;
    } catch (err) {
      console.warn('[Redis] Client initialization warning:', err);
      redisClient = null;
    }
  }

  return redisClient;
}

export interface RedisHealthStatus {
  connected: boolean;
  source: 'upstash' | 'fallback';
  views: number;
  urlConfigured: boolean;
  tokenConfigured: boolean;
  urlHost?: string;
  error?: string;
  latencyMs?: number;
}

export async function checkRedisHealth(): Promise<RedisHealthStatus> {
  const { url, hasConfig, rawUrl } = getRedisCredentials();
  const tokenConfigured = Boolean(process.env.UPSTASH_REDIS_REST_TOKEN);

  if (!hasConfig) {
    return {
      connected: false,
      source: 'fallback',
      views: localFallbackViews,
      urlConfigured: Boolean(rawUrl),
      tokenConfigured,
      error: 'Upstash Redis credentials missing or incomplete.',
    };
  }

  let host = '';
  try {
    host = new URL(url).hostname;
  } catch {
    host = url;
  }

  const redis = getRedis();
  if (!redis) {
    return {
      connected: false,
      source: 'fallback',
      views: localFallbackViews,
      urlConfigured: true,
      tokenConfigured: true,
      urlHost: host,
      error: 'Unable to initialize Upstash Redis client.',
    };
  }

  const start = Date.now();
  try {
    const pingResult = await Promise.race([
      redis.ping(),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error('Redis ping timeout (3000ms)')), 3000)
      ),
    ]);

    const latencyMs = Date.now() - start;
    const views = (await redis.get<number | string>(REDIS_VIEWS_KEY)) ?? 0;
    const parsedViews = typeof views === 'number' ? views : parseInt(String(views), 10) || 0;

    return {
      connected: pingResult === 'PONG' || Boolean(pingResult),
      source: 'upstash',
      views: parsedViews,
      urlConfigured: true,
      tokenConfigured: true,
      urlHost: host,
      latencyMs,
    };
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : String(error);
    return {
      connected: false,
      source: 'fallback',
      views: localFallbackViews,
      urlConfigured: true,
      tokenConfigured: true,
      urlHost: host,
      latencyMs: Date.now() - start,
      error: errorMsg,
    };
  }
}

export async function fetchCurrentViews(): Promise<{ views: number; source: 'upstash' | 'fallback' }> {
  const redis = getRedis();

  if (redis) {
    try {
      const views = await Promise.race([
        redis.get<number | string>(REDIS_VIEWS_KEY),
        new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error('Redis get timeout')), 2500)
        ),
      ]);

      if (views !== null && views !== undefined) {
        const count = typeof views === 'number' ? views : parseInt(String(views), 10) || 0;
        return { views: count, source: 'upstash' };
      }

      return { views: 0, source: 'upstash' };
    } catch (error) {
      console.warn('[Redis] Failed to fetch views from Upstash, using local counter:', error);
    }
  }

  return { views: localFallbackViews, source: 'fallback' };
}

export async function incrementVisitorViews(visitorKey: string): Promise<{
  views: number;
  newVisit: boolean;
  source: 'upstash' | 'fallback';
}> {
  const redis = getRedis();

  if (redis) {
    try {
      // SADD returns 1 if new visitor added, 0 if already visited
      const addResult = await Promise.race([
        redis.sadd(REDIS_VISITORS_SET, visitorKey),
        new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error('Redis sadd timeout')), 2500)
        ),
      ]);

      const isNew = addResult === 1;

      if (isNew) {
        const newCount = await redis.incr(REDIS_VIEWS_KEY);
        return {
          views: typeof newCount === 'number' ? newCount : parseInt(String(newCount), 10) || 1,
          newVisit: true,
          source: 'upstash',
        };
      }

      const currentCount = await redis.get<number | string>(REDIS_VIEWS_KEY);
      const parsed =
        typeof currentCount === 'number'
          ? currentCount
          : parseInt(String(currentCount), 10) || 0;

      return {
        views: parsed,
        newVisit: false,
        source: 'upstash',
      };
    } catch (error) {
      console.warn('[Redis] Error during increment on Upstash, falling back cleanly:', error);
    }
  }

  // Resilient fallback logic without artificial numbers
  const isNew = !localVisitedSet.has(visitorKey);
  if (isNew) {
    localVisitedSet.add(visitorKey);
    localFallbackViews += 1;
  }

  return {
    views: localFallbackViews,
    newVisit: isNew,
    source: 'fallback',
  };
}

export async function resetRedisViews(targetCount = 0): Promise<{ success: boolean; views: number }> {
  const redis = getRedis();
  if (redis) {
    try {
      await redis.set(REDIS_VIEWS_KEY, targetCount);
      if (targetCount === 0) {
        await redis.del(REDIS_VISITORS_SET);
      }
      return { success: true, views: targetCount };
    } catch (err) {
      console.error('[Redis] Failed to reset views:', err);
    }
  }
  localFallbackViews = targetCount;
  localVisitedSet.clear();
  return { success: true, views: targetCount };
}
