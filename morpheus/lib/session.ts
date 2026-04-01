const STORAGE_KEY = "morpheus_session_id";
const SESSION_LIST_KEY = "morpheus_session_ids";

export function getOrCreateLocalSessionId(): string {
  const existing = window.localStorage.getItem(STORAGE_KEY);
  if (existing) return existing;

  const id = crypto.randomUUID();
  window.localStorage.setItem(STORAGE_KEY, id);
  addSessionId(id);
  return id;
}

export function getLocalSessionIds(): string[] {
  const raw = window.localStorage.getItem(SESSION_LIST_KEY);
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((id) => typeof id === "string");
  } catch {
    return [];
  }
}

export function addSessionId(id: string) {
  const current = getLocalSessionIds().filter((value) => value !== id);
  const next = [id, ...current].slice(0, 50);
  window.localStorage.setItem(SESSION_LIST_KEY, JSON.stringify(next));
}
