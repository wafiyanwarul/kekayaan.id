import { NextResponse } from "next/server"
import { authenticateApiRequest, getCorsHeaders, handleCorsPreflight } from "@/lib/supabase/api-auth"
import { getHistoricalData } from "@/features/assets/utils/history"

export function OPTIONS(request: Request) {
  return handleCorsPreflight(request)
}

export async function GET(request: Request) {
  const corsHeaders = getCorsHeaders(request)
  const requestUrl = new URL(request.url)
  const monthsParam = requestUrl.searchParams.get("months")
  const months = monthsParam ? parseInt(monthsParam, 10) : 6

  if (isNaN(months) || months <= 0 || months > 36) {
    return NextResponse.json({ error: "Invalid months parameter" }, { status: 400, headers: corsHeaders })
  }

  const { supabase, user } = await authenticateApiRequest(request)

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401, headers: corsHeaders })
  }

  try {
    // Pass the authenticated supabase client directly — no Prisma involved
    const data = await getHistoricalData(supabase, user.id, months)
    return NextResponse.json(data, { headers: corsHeaders })
  } catch (error: any) {
    console.error("Failed to fetch historical dashboard data:", error)
    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500, headers: corsHeaders }
    )
  }
}

