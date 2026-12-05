import crypto from 'crypto';

const store = new Map<string, { exp: number; val: any }>();

export function cacheKey(prefix: string, input: string): string {
  const hash = crypto.createHash('sha256').update(input).digest('hex').slice(0, 24);
  return `${prefix}:${hash}`;
}

export function getCache<T>(key: string): T | null {
  const hit = store.get(key);
  if (!hit) return null;
  if (hit.exp <= Date.now()) {
    store.delete(key);
    return null;
  }
  return hit.val as T;
}

export function setCache(key: string, val: any, ttlMs = 10 * 60 * 1000) {
  if (store.size > 300) {
    const first = store.keys().next().value;
    if (first) store.delete(first);
  }
  store.set(key, { exp: Date.now() + ttlMs, val });
}
