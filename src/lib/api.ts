interface ErrorPayload {
  error?: string;
  message?: string;
}

interface ViewsResponse {
  views: number;
  success?: boolean;
  newVisit?: boolean;
  message?: string;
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

export function incrementViews() {
  return request<ViewsResponse>('/api/views/increment', {
    method: 'POST',
  });
}

export function getViews() {
  return request<ViewsResponse>('/api/views');
}
