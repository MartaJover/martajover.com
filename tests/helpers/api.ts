const API_URL = process.env.CMS_API_URL ?? "http://localhost:8000";
const ADMIN_TOKEN = process.env.ADMIN_API_TOKEN ?? "dev-token";

export async function isApiAvailable(): Promise<boolean> {
  try {
    const response = await fetch(`${API_URL}/health`, { signal: AbortSignal.timeout(3000) });
    return response.ok;
  } catch {
    return false;
  }
}

export async function fetchCms(locale: "en" | "es") {
  const response = await fetch(`${API_URL}/api/cms?locale=${locale}`);
  if (!response.ok) {
    throw new Error(`CMS API failed: ${response.status}`);
  }
  return response.json();
}

export async function apiFetch(path: string, options: RequestInit = {}) {
  const headers = new Headers(options.headers);
  if (options.method && options.method !== "GET") {
    headers.set("Authorization", `Bearer ${ADMIN_TOKEN}`);
  }
  if (options.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${API_URL}${path}`, { ...options, headers });
  if (!response.ok) {
    throw new Error(`${path} failed: ${response.status} ${await response.text()}`);
  }
  return response.status === 204 ? null : response.json();
}

export { API_URL, ADMIN_TOKEN };
