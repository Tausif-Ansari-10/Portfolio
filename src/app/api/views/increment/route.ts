import { NextRequest, NextResponse } from 'next/server';
import { getRedis, hasRedisConfig } from '@/lib/server/redis';

function getVisitorKey(request: NextRequest) {
  const forwardedFor = request.headers.get('x-forwarded-for');
  const realIp = request.headers.get('x-real-ip');
  const userAgent = request.headers.get('user-agent') ?? 'unknown';
  const baseIdentifier =
    forwardedFor?.split(',')[0]?.trim() || realIp?.trim() || userAgent;

  return baseIdentifier.replace(/[^a-zA-Z0-9:.-]/g, '_');
}

export async function POST(request: NextRequest) {
  const redis = getRedis();

  if (!hasRedisConfig() || !redis) {
    return NextResponse.json({ views: 0, message: 'Redis not configured' });
  }

  try {
    const visitorKey = getVisitorKey(request);
    const totalViewsKey = 'totalViews';
    const uniqueVisitKey = `visit:${visitorKey}`;

    const existingVisit = await redis.get(uniqueVisitKey);

    if (!existingVisit) {
      await redis.set(uniqueVisitKey, '1', { ex: 60 * 60 * 24 });
      await redis.incr(totalViewsKey);
    }

    const views = await redis.get<number>(totalViewsKey);

    return NextResponse.json({
      success: true,
      views: views ?? 0,
      newVisit: !existingVisit,
    });
  } catch (error) {
    console.error('Views increment failed:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Unable to update the view counter right now.',
      },
      { status: 500 }
    );
  }
}
