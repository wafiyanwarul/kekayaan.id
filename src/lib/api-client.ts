import { createClient } from "@/lib/supabase/client"

const DEFAULT_NATIVE_API_URL = "https://kekayaan-id.vercel.app"

/**
 * Resolves the API base URL.
 * - On web (desktop/mobile browser), returns "" so requests stay same-origin.
 * - Inside Capacitor native runtime, returns the deployed backend URL.
 */
export async function getApiBaseUrl(): Promise<string> {
  if (typeof window === "undefined") return ""

  try {
    const { Capacitor } = await import("@capacitor/core")
    if (Capacitor.isNativePlatform()) {
      const configured =
        process.env.NEXT_PUBLIC_API_BASE_URL ||
        process.env.NEXT_PUBLIC_APP_URL ||
        DEFAULT_NATIVE_API_URL
      return configured.replace(/\/+$/, "")
    }
  } catch {
    // Fallback to same-origin when Capacitor is unavailable
  }

  return ""
}

/**
 * Wrapper around fetch() that automatically:
 * 1. Prepends the deployed API base URL when running inside Capacitor native.
 * 2. Attaches the Supabase Bearer access token so cross-origin native requests authenticate cleanly.
 */
export async function apiFetch(path: string, init: RequestInit = {}): Promise<Response> {
  const baseUrl = await getApiBaseUrl()
  const normalizedPath = path.startsWith("/") ? path : `/${path}`
  const url = `${baseUrl}${normalizedPath}`

  const headers = new Headers(init.headers)

  try {
    const supabase = createClient()
    const {
      data: { session },
    } = await supabase.auth.getSession()

    if (session?.access_token && !headers.has("Authorization")) {
      headers.set("Authorization", `Bearer ${session.access_token}`)
    }
  } catch {
    // Non-fatal: let the API route return 401 if no auth is present
  }

  return fetch(url, {
    ...init,
    headers,
    credentials: baseUrl ? "omit" : "include",
  })
}
