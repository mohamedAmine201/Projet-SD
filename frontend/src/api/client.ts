export const tokens = {
  get access() { return localStorage.getItem("access"); },
  get refresh() { return localStorage.getItem("refresh"); },
  set(access: string, refresh?: string) {
    localStorage.setItem("access", access);
    if (refresh) localStorage.setItem("refresh", refresh);
  },
  clear() { localStorage.removeItem("access"); localStorage.removeItem("refresh"); },
};

let refreshing: Promise<boolean> | null = null; // shared so parallel 401s refresh once

async function refreshAccess() {
  const refresh = tokens.refresh;
  if (!refresh) return false;
  const res = await fetch("/api/users/token/refresh/", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refresh }),
  });
  if (!res.ok) return false;
  const data = await res.json();
  tokens.set(data.access, data.refresh);
  return true;
}

export async function api<T>(path: string, options: RequestInit = {}, auth = true, retry = true): Promise<T> {
  const headers = new Headers(options.headers);
  if (options.body) headers.set("Content-Type", "application/json");
  if (auth && tokens.access) headers.set("Authorization", `Bearer ${tokens.access}`);
  const res = await fetch(`/api${path}`, { ...options, headers });

  if (res.status === 401 && auth) {
    if (retry) {
      refreshing ??= refreshAccess().finally(() => { refreshing = null; });
      if (await refreshing) return api<T>(path, options, auth, false);
    }
    tokens.clear();
    window.dispatchEvent(new Event("session-expired"));
  }
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const msg = data && Object.values(data).flat().filter((v) => typeof v === "string").join(" ");
    throw new Error(msg || `Request failed (${res.status})`);
  }
  return data as T;
}

/** Accepts a plain array or a paginated DRF response (first page). */
export const list = async <T,>(path: string) => {
  const data = await api<T[] | { results: T[] }>(path);
  return Array.isArray(data) ? data : data.results;
};
