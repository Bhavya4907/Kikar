import { createClient } from "@supabase/supabase-js"

const supabaseUrl = () => process.env.NEXT_PUBLIC_SUPABASE_URL || ""
const anonKey = () => process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""

function looksConfigured(url, key) {
  return Boolean(url && key && url.startsWith("http") && !url.includes("your_supabase_url") && !url.includes("your-project-id"))
}

export const isProduction = () => process.env.NODE_ENV === "production"

/** Extract best-effort client IP for defense-in-depth burst rate limiting. */
export function getClientIp(request) {
  const forwarded = request.headers.get("x-forwarded-for") || ""
  const first = forwarded.split(",")[0]?.trim()
  return first || request.headers.get("x-real-ip") || "unknown"
}

/**
 * Verifies the Supabase access token sent in `Authorization: Bearer <jwt>` and returns the
 * authenticated user, or null. Never trust a userId from the request body.
 */
export async function getAuthedUser(request) {
  const header = request.headers.get("authorization") || ""
  const token = header.toLowerCase().startsWith("bearer ") ? header.slice(7).trim() : ""
  if (!token) return null
  if (!looksConfigured(supabaseUrl(), anonKey())) return null

  try {
    const client = createClient(supabaseUrl(), anonKey(), {
      auth: { persistSession: false, autoRefreshToken: false },
    })
    const { data, error } = await client.auth.getUser(token)
    if (error || !data?.user) return null
    return data.user
  } catch (err) {
    console.warn("getAuthedUser failed:", err?.message || err)
    return null
  }
}

/**
 * Ensures a newly signed-up user has a profile row before server-side quota RPCs run.
 */
export async function ensureUserProfile(admin, user) {
  if (!admin || !user?.id) return
  try {
    const meta = user.user_metadata || {}
    const baseName = String(meta.username || user.email?.split("@")[0] || "user")
      .toLowerCase()
      .replace(/[^a-z0-9_]/g, "_")
      .slice(0, 20) || "user"
    const uniqueSuffix = String(user.id).replace(/-/g, "").slice(0, 4)

    const { error } = await admin.from("profiles").upsert(
      {
        id: user.id,
        username: `${baseName}_${uniqueSuffix}`,
        display_name: meta.display_name || meta.full_name || meta.username || baseName,
        avatar_url: meta.avatar_url || "",
        plan_tier: "free",
        is_online: true,
        last_seen: new Date().toISOString(),
      },
      { onConflict: "id", ignoreDuplicates: true }
    )
    if (error) console.warn("ensureUserProfile failed:", error.message)
  } catch (err) {
    console.warn("ensureUserProfile exception:", err?.message || err)
  }
}

/**
 * Service-role client for trusted server-side writes (plans, quotas).
 * There is deliberately NO fallback to the anon key: with the anon key these writes would
 * silently fail (RLS) or, worse, tempt a loosened policy.
 */
export function getSupabaseAdmin() {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || ""
  if (!looksConfigured(supabaseUrl(), key)) return null
  return createClient(supabaseUrl(), key, {
    auth: { persistSession: false, autoRefreshToken: false },
  })
}

/** Optional cross-origin allow-list. The app calls its own origin, so the default is "none". */
export function corsHeadersFor(request) {
  const allowed = (process.env.ALLOWED_ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean)
  const origin = request.headers.get("origin") || ""
  const headers = { Vary: "Origin" }
  if (origin && allowed.includes(origin)) {
    headers["Access-Control-Allow-Origin"] = origin
    headers["Access-Control-Allow-Methods"] = "POST, OPTIONS"
    headers["Access-Control-Allow-Headers"] = "Content-Type, Authorization"
  }
  return headers
}
