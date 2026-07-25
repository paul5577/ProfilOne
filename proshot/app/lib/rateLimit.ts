import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { NextRequest } from "next/server";

/**
 * API 비용 폭주 방지용 사용량 제한.
 *
 * 왜 필요한가:
 *  - /api/generate 는 클릭 1회당 Gemini Lite(~$0.03~0.07) + Pro(~$0.134) 를
 *    동시에 호출하여 약 $0.17~0.20 이 발생한다.
 *  - 로그인/결제가 아직 없어 누구나 무제한 호출이 가능한 상태였다.
 *  - 이 파일은 그 구멍을 막기 위한 최소 방어선이다.
 *    (로그인·결제 붙이면 이 위에 진짜 요금제 로직을 추가한다.)
 *
 * 설정 방법:
 *  1. https://console.upstash.com 에서 무료 Redis 데이터베이스 생성
 *     (또는 Vercel 대시보드 → Storage → Marketplace → Upstash 로 원클릭 연결)
 *  2. 발급된 REST URL / TOKEN 을 Vercel 프로젝트 환경변수에 추가:
 *     UPSTASH_REDIS_REST_URL=...
 *     UPSTASH_REDIS_REST_TOKEN=...
 *  3. 로컬 개발용으로는 .env.local 에도 동일하게 추가
 *
 * 환경변수가 없으면(로컬 개발 등) 제한 없이 통과시킨다 — 즉, 반드시
 * 프로덕션(Vercel) 환경변수에는 채워 넣어야 실제로 보호가 걸린다.
 */

// Vercel Marketplace로 Upstash를 연결하면 Custom Prefix를 붙여도
// Upstash 자체 기본 변수명(KV_REST_API_URL/TOKEN)에 접두사가 붙는 형태로 생성된다.
// 두 가지 네이밍을 모두 지원해서 어떤 방식으로 연결했든 동작하도록 한다.
const redisUrl =
  process.env.UPSTASH_REDIS_REST_URL ??
  process.env.UPSTASH_REDIS_REST_KV_REST_API_URL;
const redisToken =
  process.env.UPSTASH_REDIS_REST_TOKEN ??
  process.env.UPSTASH_REDIS_REST_KV_REST_API_TOKEN;

const redis =
  redisUrl && redisToken
    ? new Redis({
        url: redisUrl,
        token: redisToken,
      })
    : null;

// 전체 생성 요청: IP 1개당 하루 15회 (Lite + Pro 합산 시도 횟수 기준)
export const generalLimiter = redis
  ? new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(15, "1 d"),
      analytics: true,
      prefix: "ratelimit:generate:general",
    })
  : null;

// Pro 레인 전용: IP 1개당 하루 5회 — 원가의 대부분을 차지하므로 더 강하게 제한
export const proLimiter = redis
  ? new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(5, "1 d"),
      analytics: true,
      prefix: "ratelimit:generate:pro",
    })
  : null;

/** Vercel 환경에서 실제 클라이언트 IP 추출 */
export function getClientIp(req: NextRequest): string {
  const forwardedFor = req.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }
  const realIp = req.headers.get("x-real-ip");
  if (realIp) return realIp;
  return "unknown";
}

export interface LimitCheckResult {
  allowed: boolean;
  remaining: number;
  limit: number;
}

export async function checkGeneralLimit(ip: string): Promise<LimitCheckResult> {
  if (!generalLimiter) {
    // Redis 미설정 상태 — 통과는 시키되 콘솔에 경고를 남긴다.
    console.warn(
      "[rateLimit] UPSTASH 환경변수가 설정되지 않아 사용량 제한이 비활성화된 상태입니다."
    );
    return { allowed: true, remaining: Infinity, limit: Infinity };
  }
  const { success, remaining, limit } = await generalLimiter.limit(ip);
  return { allowed: success, remaining, limit };
}

export async function checkProLimit(ip: string): Promise<LimitCheckResult> {
  if (!proLimiter) {
    return { allowed: true, remaining: Infinity, limit: Infinity };
  }
  const { success, remaining, limit } = await proLimiter.limit(ip);
  return { allowed: success, remaining, limit };
}
