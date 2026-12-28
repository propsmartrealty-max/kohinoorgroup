import { NextRequest } from "next/server";

const rateMap = new Map<string, { count: number; resetAt: number }>();
const responseCache = new Map<string, { value: unknown; expiresAt: number }>();

const MAX_CACHE_ENTRIES = 100;

export function getClientIp(request: NextRequest): string {
  return (
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "local"
  );
}

export function checkAiRateLimit(
  request: NextRequest,
  bucket: string,
  maxRequests = 20,
  windowMs = 60_000
): { allowed: true } | { allowed: false; retryAfterSec: number } {
  const key = `${bucket}:${getClientIp(request)}`;
  const now = Date.now();
  const record = rateMap.get(key);

  if (record && now < record.resetAt) {
    if (record.count >= maxRequests) {
      return {
        allowed: false,
        retryAfterSec: Math.max(1, Math.ceil((record.resetAt - now) / 1000)),
      };
    }
    record.count += 1;
    return { allowed: true };
  }

  rateMap.set(key, { count: 1, resetAt: now + windowMs });
  return { allowed: true };
}

export function getCachedAiResponse<T>(cacheKey: string): T | null {
  const entry = responseCache.get(cacheKey);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    responseCache.delete(cacheKey);
    return null;
  }
  return entry.value as T;
}

export function setCachedAiResponse(
  cacheKey: string,
  value: unknown,
  ttlMs = 300_000
): void {
  if (responseCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = responseCache.keys().next().value;
    if (oldestKey) responseCache.delete(oldestKey);
  }
  responseCache.set(cacheKey, {
    value,
    expiresAt: Date.now() + ttlMs,
  });
}
