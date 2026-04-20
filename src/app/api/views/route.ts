import { NextResponse } from 'next/server';
import { getRedis, hasRedisConfig } from '@/lib/server/redis';

export async function GET() {
  const redis = getRedis();

  if (!hasRedisConfig() || !redis) {
    return NextResponse.json({ views: 0 });
  }

  try {
    const views = await redis.get<number>('totalViews');
    return NextResponse.json({ views: views ?? 0 });
  } catch (error) {
    console.error('Views lookup failed:', error);
    return NextResponse.json({ views: 0 }, { status: 500 });
  }
}
