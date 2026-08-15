import { Redis } from "@upstash/redis";

export function getRedis() {
  const restUrl =
    process.env.UPSTASH_REDIS_REST_URL ||
    process.env.BAKE05_KV_REST_API_URL ||
    process.env.KV_REST_API_URL;

  const restToken =
    process.env.UPSTASH_REDIS_REST_TOKEN ||
    process.env.BAKE05_KV_REST_API_TOKEN ||
    process.env.KV_REST_API_TOKEN;

  if (!restUrl || !restToken) {
    throw new Error(
      "Redis storage nije konfigurisan. Postavite UPSTASH_REDIS_REST_URL i UPSTASH_REDIS_REST_TOKEN (ili BAKE05_KV_REST_API_URL i BAKE05_KV_REST_API_TOKEN)."
    );
  }

  return new Redis({ url: restUrl, token: restToken });
}
