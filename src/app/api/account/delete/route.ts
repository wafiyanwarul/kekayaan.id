import { NextResponse } from "next/server"
import { createClient as createAdminClient } from "@supabase/supabase-js"
import { authenticateApiRequest, getCorsHeaders, handleCorsPreflight } from "@/lib/supabase/api-auth"
import { getSupabaseConfig } from "@/lib/supabase/env"

export const runtime = "nodejs"

export function OPTIONS(request: Request) {
  return handleCorsPreflight(request)
}

/**
 * DELETE /api/account/delete
 *
 * Permanently deletes the authenticated user's account and cascades all user-owned data.
 * Required for Google Play Store & Apple App Store compliance.
 */
export async function DELETE(request: Request) {
  const corsHeaders = getCorsHeaders(request)

  const { user, error: authError } = await authenticateApiRequest(request)
  if (authError || !user) {
    return NextResponse.json(
      { error: "Unauthorized. Silakan login kembali sebelum menghapus akun." },
      { status: 401, headers: corsHeaders }
    )
  }

  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!serviceRoleKey) {
    console.error("[account/delete] SUPABASE_SERVICE_ROLE_KEY is not configured")
    return NextResponse.json(
      { error: "Layanan penghapusan akun belum dikonfigurasi di server." },
      { status: 503, headers: corsHeaders }
    )
  }

  try {
    const { url } = getSupabaseConfig()
    const adminSupabase = createAdminClient(url, serviceRoleKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    })

    const { error: deleteError } = await adminSupabase.auth.admin.deleteUser(user.id)
    if (deleteError) {
      console.error("[account/delete] Failed to delete user:", deleteError)
      return NextResponse.json(
        { error: "Gagal menghapus akun. Silakan coba lagi atau hubungi support@kekayaan.id." },
        { status: 500, headers: corsHeaders }
      )
    }

    return NextResponse.json(
      { success: true, message: "Akun dan seluruh data berhasil dihapus secara permanen." },
      { status: 200, headers: { ...corsHeaders, "Cache-Control": "no-store" } }
    )
  } catch (err) {
    console.error("[account/delete] Unexpected error:", err)
    return NextResponse.json(
      { error: "Terjadi kesalahan saat menghapus akun." },
      { status: 500, headers: corsHeaders }
    )
  }
}
