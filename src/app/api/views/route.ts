import { NextResponse } from 'next/server';
import { fetchCurrentViews } from '@/lib/server/redis';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  try {
    const { views, source } = await fetchCurrentViews();

    return NextResponse.json(
      {
        success: true,
        views,
        source,
      },
      {
        headers: {
          'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
        },
      }
    );
  } catch (error) {
    console.error('Views lookup failed:', error);
    return NextResponse.json(
      {
        success: true,
        views: 0,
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
