// Base URL of the Render-hosted API, without a trailing slash.
// It is inlined at build time, so changing it requires a new build.
const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000").replace(/\/$/, "");

export function apiUrl(path: string): string {
  return `${API_URL}${path}`;
}
