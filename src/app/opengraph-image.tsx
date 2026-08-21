import { ImageResponse } from 'next/og';
import { siteConfig } from '@/lib/site';

export const alt = siteConfig.title;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';
export const runtime = 'nodejs';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background:
            'radial-gradient(circle at top left, rgba(0, 212, 255, 0.24), transparent 35%), linear-gradient(135deg, #050508 0%, #0d0d14 55%, #10192a 100%)',
          color: '#f8fafc',
          padding: '56px',
          border: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: '-0.03em',
            }}
          >
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 18,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(135deg, #00d4ff, #2563eb)',
                color: '#050508',
                fontSize: 26,
                fontWeight: 800,
              }}
            >
              TA
            </div>
            <span>{siteConfig.owner}</span>
          </div>
          <div
            style={{
              display: 'flex',
              borderRadius: 9999,
              padding: '10px 18px',
              border: '1px solid rgba(255,255,255,0.12)',
              fontSize: 18,
              color: '#67e8f9',
            }}
          >
            Full Stack Developer
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '22px',
            maxWidth: 980,
          }}
        >
          <div
            style={{
              display: 'flex',
              fontSize: 72,
              lineHeight: 1.02,
              fontWeight: 800,
              letterSpacing: '-0.05em',
            }}
          >
            Building fast, scalable web experiences.
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 28,
              lineHeight: 1.4,
              color: '#cbd5e1',
              maxWidth: 900,
            }}
          >
            Next.js, React, Node.js, TypeScript, and production-focused full stack
            engineering from Surat, India.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: 22,
            color: '#94a3b8',
          }}
        >
          <div style={{ display: 'flex', gap: '22px' }}>
            <span>Next.js</span>
            <span>TypeScript</span>
            <span>MERN</span>
          </div>
          <span>{siteConfig.url.replace(/^https?:\/\//, '')}</span>
        </div>
      </div>
    ),
    size
  );
}
