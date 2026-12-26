const API_URL = import.meta.env.VITE_API_URL;
const API_PREFIX = "/api/v1";

export const apiRequest = async <T>(
  endpoint: string,
  method = "GET",
  body?: unknown,
  token?: string
): Promise<T> => {
  const response = await fetch(`${API_URL}${API_PREFIX}${endpoint}`, {
    method,
    headers: {
      ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(result.message || `Request failed (${response.status})`);
  }

  return (result.data ?? result) as T;
};
