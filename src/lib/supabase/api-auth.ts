import { NextResponse } from "next/server"
import { createClient as createSupabaseJsClient, type SupabaseClient, type User } from "@supabase/supabase-js"
import { createClient as createServerCookieClient } from "@/lib/supabase/server"
import { getSupabaseConfig } from "@/lib/supabase/env"

const ALLOWED_ORIGINS = new Set([
  "capacitor://localhost",
  "ionic://localhost",
  "http://localhost",
  "https://localhost",
  "http://localhost:3000",
  "https://kekayaan-id.vercel.app",
  "https://kekayaan.id",
  "https://www.kekayaan.id",
])

/**
 * Builds CORS headers for both web and Capacitor native origins.
 */
export function getCorsHeaders(request: Request): Record<string, string> {
  const origin = request.headers.get("origin")
  const allowedOrigin =
    origin && (ALLOWED_ORIGINS.has(origin) || origin.endsWith(".vercel.app"))
      ? origin
      : "https://kekayaan-id.vercel.app"

  return {
    "Access-Control-Allow-Origin": allowedOrigin,
    "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  }
}

export function handleCorsPreflight(request: Request): NextResponse {
  return new NextResponse(null, {
    status: 204,
    headers: getCorsHeaders(request),
  })
}

export interface ApiAuthResult {
  supabase: SupabaseClient
  user: User | null
  error: Error | null
}

/**
 * Authenticates an API route request using either:
 * 1. `Authorization: Bearer <token>` (used by Capacitor native app)
 * 2. Cookie-based Supabase session (used by Next.js web app)
 */
export async function authenticateApiRequest(request: Request): Promise<ApiAuthResult> {
  const authHeader = request.headers.get("authorization")
  const bearerMatch = authHeader?.match(/^Bearer\s+(.+)$/i)

  if (bearerMatch?.[1]) {
    const token = bearerMatch[1].trim()
    const { url, key } = getSupabaseConfig()
    const supabase = createSupabaseJsClient(url, key, {
      global: {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    })

    const {
      data: { user },
      error,
    } = await supabase.auth.getUser(token)

    return { supabase, user, error }
  }

  const supabase = await createServerCookieClient()
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  return { supabase, user, error }
}
