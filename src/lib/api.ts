interface ErrorPayload {
  error?: string;
  message?: string;
}

export interface ViewsResponse {
  views: number;
  success?: boolean;
  newVisit?: boolean;
  source?: 'upstash' | 'fallback' | 'development_no_increment';
  message?: string;
}

function getClientVisitorId(): string {
  if (typeof window === 'undefined') return '';
  try {
    const existing = localStorage.getItem('portfolio_vid');
    if (existing && existing.length > 8) {
      return existing;
    }
    const newId =
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `vid_${Date.now()}_${Math.random().toString(36).substring(2, 10)}`;
    localStorage.setItem('portfolio_vid', newId);
    return newId;
  } catch {
    return '';
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, {
    cache: 'no-store',
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
  });

  const payload = (await response.json().catch(() => ({}))) as T & ErrorPayload;

  if (!response.ok) {
    throw new Error(
      payload.error ?? payload.message ?? 'Something went wrong. Please try again.'
    );
  }

  return payload;
}

export function submitContact(data: {
  name: string;
  email: string;
  message: string;
}) {
  return request<{ success: boolean; message: string }>('/api/contact', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function incrementViews(force = false): Promise<ViewsResponse> {
  try {
    const url = force ? '/api/views/increment?force=true' : '/api/views/increment';
    const visitorId = getClientVisitorId();
    return await request<ViewsResponse>(url, {
      method: 'POST',
      body: JSON.stringify({ visitorId }),
    });
  } catch (error) {
    console.warn('[API] incrementViews failed, falling back to GET /api/views:', error);
    return getViews();
  }
}

export async function getViews(): Promise<ViewsResponse> {
  try {
    return await request<ViewsResponse>('/api/views');
  } catch {
    return { views: 0, success: true, source: 'fallback' };
  }
}
