const fallbackBaseUrl = 'http://localhost:3000';

function normalizeUrl(value?: string) {
  if (!value) {
    return fallbackBaseUrl;
  }

  const trimmed = value.trim().replace(/^['"]|['"]$/g, '');

  if (!trimmed) {
    return fallbackBaseUrl;
  }

  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed.replace(/\/$/, '');
  }

  return `https://${trimmed.replace(/\/$/, '')}`;
}

const baseUrl = normalizeUrl(
  process.env.NEXT_PUBLIC_SITE_URL ??
    process.env.VERCEL_PROJECT_PRODUCTION_URL ??
    process.env.VERCEL_URL
);

export const siteConfig = {
  owner: 'Tausif Ansari',
  name: 'Tausif Ansari Portfolio',
  title: 'Tausif Ansari | Full Stack Developer Portfolio',
  description:
    'Full Stack Developer portfolio of Tausif Ansari featuring Next.js, MERN stack projects, modern frontend engineering, and production-ready backend work.',
  shortDescription:
    'Full Stack Developer building fast, scalable web products with Next.js, React, Node.js, and TypeScript.',
  location: 'Surat, Gujarat, India',
  locale: 'en_IN',
  url: baseUrl,
  keywords: [
    'Tausif Ansari',
    'Full Stack Developer',
    'MERN Developer',
    'Next.js Portfolio',
    'React Developer',
    'Node.js Developer',
    'TypeScript Portfolio',
    'Frontend Developer India',
    'Backend Developer India',
    'Software Engineer Portfolio',
  ],
} as const;

export function absoluteUrl(path = '/') {
  return new URL(path, siteConfig.url).toString();
}
