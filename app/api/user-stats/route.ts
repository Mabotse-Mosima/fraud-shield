import { type NextRequest, NextResponse } from "next/server"
import { mockUserStats } from "@/lib/mock-data"

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const userId = searchParams.get("userId") || "user123"

  const stats = mockUserStats[userId as keyof typeof mockUserStats] || {
    safetyScore: 50,
    fraudsBlocked: 0,
    scamSMSDetected: 0,
    suspiciousTransactionsBlocked: 0,
    lastUpdated: new Date().toISOString(),
  }

  return NextResponse.json({
    success: true,
    stats,
  })
}
