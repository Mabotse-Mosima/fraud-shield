import { type NextRequest, NextResponse } from "next/server"

// Mock user transaction patterns for demo
const userPatterns = new Map([
  [
    "user123",
    {
      avgAmount: 250,
      commonRecipients: ["27821234567", "27829876543"],
      usualTimeRange: { start: 8, end: 22 },
      maxSingleTransaction: 1000,
      avgDailyTransactions: 3,
    },
  ],
])

// Simple anomaly detection algorithm
function detectTransactionAnomaly(transaction: any, userId: string) {
  const pattern = userPatterns.get(userId)
  if (!pattern) return { isAnomaly: false, riskScore: 0, reasons: [] }

  const reasons = []
  let riskScore = 0

  // Check amount anomaly
  if (transaction.amount > pattern.maxSingleTransaction * 2) {
    reasons.push("riskFactorHighAmount")
    riskScore += 40
  }

  // Check recipient anomaly
  if (!pattern.commonRecipients.includes(transaction.recipient)) {
    reasons.push("riskFactorNewRecipient")
    riskScore += 20
  }

  // Check time anomaly
  const hour = new Date(transaction.timestamp).getHours()
  if (hour < pattern.usualTimeRange.start || hour > pattern.usualTimeRange.end) {
    reasons.push("riskFactorUnusualTime")
    riskScore += 15
  }

  // Check frequency anomaly
  if (transaction.dailyCount > pattern.avgDailyTransactions * 3) {
    reasons.push("riskFactorHighFrequency")
    riskScore += 25
  }

  return {
    isAnomaly: riskScore > 50,
    riskScore,
    reasons,
    recommendation: riskScore > 70 ? "BLOCK" : riskScore > 50 ? "VERIFY" : "ALLOW",
  }
}

export async function POST(request: NextRequest) {
  try {
    const transaction = await request.json()

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    const analysis = detectTransactionAnomaly(transaction, transaction.userId)

    return NextResponse.json({
      success: true,
      analysis,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to analyze transaction" }, { status: 500 })
  }
}
