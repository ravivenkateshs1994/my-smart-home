import { config } from "../config.js";

export interface HaState {
  entity_id: string;
  state: string;
  attributes: Record<string, unknown>;
  last_changed: string;
  last_updated: string;
}

function apiBaseUrl(): string {
  if (process.env.SUPERVISOR_TOKEN) return "http://supervisor/core/api";
  if (!config.haUrl) throw new Error("HA_URL is not configured");
  return `${config.haUrl}/api`;
}

export async function haRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  if (!config.haToken) throw new Error("Home Assistant token is not configured");
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), config.requestTimeoutMs);
  try {
    const response = await fetch(`${apiBaseUrl()}${path}`, {
      ...init, signal: controller.signal,
      headers: { Authorization: `Bearer ${config.haToken}`, "Content-Type": "application/json", ...init.headers }
    });
    if (!response.ok) throw new Error(`Home Assistant returned HTTP ${response.status}`);
    if (response.status === 204) return undefined as T;
    return await response.json() as T;
  } finally { clearTimeout(timeout); }
}

export async function checkHaConnection(): Promise<boolean> {
  await haRequest<{ message?: string }>("/");
  return true;
}
export const getStates = (): Promise<HaState[]> => haRequest<HaState[]>("/states");
export const getState = (id: string): Promise<HaState> => haRequest<HaState>(`/states/${encodeURIComponent(id)}`);

const allowed: Record<string, Set<string>> = {
  light: new Set(["turn_on", "turn_off", "toggle"]),
  switch: new Set(["turn_on", "turn_off", "toggle"]),
  media_player: new Set(["turn_on", "turn_off", "media_play_pause", "volume_set"]),
  vacuum: new Set(["start", "stop", "return_to_base"])
};

export async function callService(domain: string, service: string, entityId: string, data: Record<string, unknown> = {}) {
  if (!allowed[domain]?.has(service)) throw new Error("Service is not enabled by this backend");
  if (!/^[a-z0-9_]+\.[a-z0-9_]+$/i.test(entityId) || !entityId.startsWith(`${domain}.`)) {
    throw new Error("Invalid entity ID for requested domain");
  }
  return haRequest(`/services/${domain}/${service}`, {
    method: "POST", body: JSON.stringify({ ...data, entity_id: entityId })
  });
}
