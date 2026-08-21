import { NextRequest, NextResponse } from 'next/server';
import { fetchCurrentViews, incrementVisitorViews } from '@/lib/server/redis';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

function isLocalhostRequest(request: NextRequest): boolean {
  const host = (request.headers.get('host') ?? '').toLowerCase();
  const forwardedHost = (request.headers.get('x-forwarded-host') ?? '').toLowerCase();
  const forwardedFor = request.headers.get('x-forwarded-for') ?? '';
  const realIp = request.headers.get('x-real-ip') ?? '';

  const isLocalHost =
    host.includes('localhost') ||
    host.includes('127.0.0.1') ||
    host.startsWith('192.168.') ||
    host.startsWith('10.') ||
    forwardedHost.includes('localhost') ||
    forwardedHost.includes('127.0.0.1');

  const isLocalIp =
    forwardedFor.includes('127.0.0.1') ||
    forwardedFor.includes('::1') ||
    realIp === '127.0.0.1' ||
    realIp === '::1';

  return isLocalHost || isLocalIp || process.env.NODE_ENV !== 'production';
}

function computeVisitorKey(request: NextRequest, clientVisitorId?: string): string {
  if (clientVisitorId && clientVisitorId.trim().length >= 8) {
    return clientVisitorId.trim().replace(/[^a-zA-Z0-9_.-]/g, '_').substring(0, 64);
  }

  const forwardedFor = request.headers.get('x-forwarded-for');
  const realIp = request.headers.get('x-real-ip');
  const cfIp = request.headers.get('cf-connecting-ip');
  const userAgent = request.headers.get('user-agent') ?? 'unknown';

  const ip = forwardedFor?.split(',')[0]?.trim() || cfIp?.trim() || realIp?.trim() || '127.0.0.1';
  const combined = `${ip}_${userAgent.substring(0, 40)}`;
  return combined.replace(/[^a-zA-Z0-9_.-]/g, '_').substring(0, 64);
}

export async function POST(request: NextRequest) {
  try {
    const url = new URL(request.url);
    const force = url.searchParams.get('force') === 'true';
    const isLocal = isLocalhostRequest(request);

    let clientVisitorId = '';
    try {
      const body = await request.json().catch(() => ({}));
      if (body && typeof body.visitorId === 'string') {
        clientVisitorId = body.visitorId;
      }
    } catch {
      // Body reading is optional
    }

    // In development / localhost, do NOT count views
    if (isLocal && !force) {
      const { views } = await fetchCurrentViews();
      return NextResponse.json(
        {
          success: true,
          views,
          newVisit: false,
          source: 'development_no_increment',
        },
        {
          headers: {
            'Cache-Control': 'no-store, no-cache, must-revalidate',
          },
        }
      );
    }

    const key = force
      ? `test_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`
      : computeVisitorKey(request, clientVisitorId);

    const result = await incrementVisitorViews(key);

    return NextResponse.json(
      {
        success: true,
        views: result.views,
        newVisit: result.newVisit,
        source: result.source,
      },
      {
        headers: {
          'Cache-Control': 'no-store, no-cache, must-revalidate',
        },
      }
    );
  } catch (error) {
    console.error('Views increment failed:', error);
    return NextResponse.json(
      {
        success: true,
        views: 0,
        newVisit: false,
        source: 'fallback',
      },
      {
        headers: {
          'Cache-Control': 'no-store',
        },
      }
    );
  }
}
