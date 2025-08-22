import { type NextRequest, NextResponse } from "next/server"

// Mock device fingerprints for demo
const deviceHistory = new Map([
  [
    "user123",
    {
      lastKnownIMEI: "123456789012345",
      lastKnownSIM: "SIM789012345",
      registeredDevices: ["123456789012345", "987654321098765"],
      lastActivity: new Date("2024-01-15").toISOString(),
    },
  ],
])

function detectSIMSwap(deviceInfo: any, userId: string) {
  const history = deviceHistory.get(userId)
  if (!history) return { isSuspicious: false, riskLevel: "LOW", reasons: [] }

  const reasons = []
  let riskLevel = "LOW"

  // Check IMEI change
  if (deviceInfo.imei !== history.lastKnownIMEI) {
    reasons.push("Device IMEI has changed")
    riskLevel = "HIGH"
  }

  // Check SIM change
  if (deviceInfo.simId !== history.lastKnownSIM) {
    reasons.push("SIM card has been replaced")
    riskLevel = riskLevel === "HIGH" ? "CRITICAL" : "MEDIUM"
  }

  // Check if device is registered
  if (!history.registeredDevices.includes(deviceInfo.imei)) {
    reasons.push("Unrecognized device")
    riskLevel = "HIGH"
  }

  // Check time since last activity
  const timeSinceLastActivity = Date.now() - new Date(history.lastActivity).getTime()
  const hoursSinceLastActivity = timeSinceLastActivity / (1000 * 60 * 60)

  if (hoursSinceLastActivity < 1 && reasons.length > 0) {
    reasons.push("Rapid device/SIM change detected")
    riskLevel = "CRITICAL"
  }

  return {
    isSuspicious: reasons.length > 0,
    riskLevel,
    reasons,
    recommendation: riskLevel === "CRITICAL" ? "BLOCK_AND_VERIFY" : riskLevel === "HIGH" ? "REQUIRE_2FA" : "MONITOR",
  }
}

export async function POST(request: NextRequest) {
  try {
    const { deviceInfo, userId } = await request.json()

    const analysis = detectSIMSwap(deviceInfo, userId)

    return NextResponse.json({
      success: true,
      analysis,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to analyze device" }, { status: 500 })
  }
}
