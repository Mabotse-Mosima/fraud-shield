import { type NextRequest, NextResponse } from "next/server"

// Phishing keywords and patterns
const phishingPatterns = [
  /click here/i,
  /urgent.*action/i,
  /account.*blocked/i,
  /verify.*immediately/i,
  /suspended.*account/i,
  /update.*details/i,
  /confirm.*identity/i,
  /security.*alert/i,
  /unauthorized.*access/i,
  /temporary.*hold/i,
]

const phishingKeywords = [
  "winner",
  "congratulations",
  "prize",
  "lottery",
  "claim now",
  "limited time",
  "act fast",
  "expires today",
  "free money",
  "government refund",
  "tax refund",
  "inheritance",
  "beneficiary",
]

const trustedSenders = ["FNB", "ABSA", "Standard Bank", "Nedbank", "Capitec", "MTN", "Vodacom", "Cell C", "Telkom"]

function classifySMS(smsText: string, sender: string) {
  let suspicionScore = 0
  const flags = []

  // Check for phishing patterns
  phishingPatterns.forEach((pattern) => {
    if (pattern.test(smsText)) {
      suspicionScore += 30
      flags.push(`Suspicious pattern: ${pattern.source}`)
    }
  })

  // Check for phishing keywords
  const lowerText = smsText.toLowerCase()
  phishingKeywords.forEach((keyword) => {
    if (lowerText.includes(keyword)) {
      suspicionScore += 15
      flags.push(`Suspicious keyword: ${keyword}`)
    }
  })

  // Check sender legitimacy
  const isTrustedSender = trustedSenders.some((trusted) => sender.toLowerCase().includes(trusted.toLowerCase()))

  if (!isTrustedSender && suspicionScore > 0) {
    suspicionScore += 20
    flags.push("Unknown sender with suspicious content")
  }

  // Check for URLs
  if (/https?:\/\//.test(smsText) && !isTrustedSender) {
    suspicionScore += 25
    flags.push("Contains suspicious links")
  }

  // Check for urgency indicators
  if (/urgent|immediate|asap|now/i.test(smsText)) {
    suspicionScore += 10
    flags.push("Creates false urgency")
  }

  const classification = suspicionScore > 50 ? "SCAM" : suspicionScore > 25 ? "SUSPICIOUS" : "SAFE"

  return {
    classification,
    suspicionScore,
    flags,
    recommendation: classification === "SCAM" ? "BLOCK" : classification === "SUSPICIOUS" ? "WARN_USER" : "ALLOW",
  }
}

export async function POST(request: NextRequest) {
  try {
    const { smsText, sender } = await request.json()

    const analysis = classifySMS(smsText, sender)

    return NextResponse.json({
      success: true,
      analysis,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to analyze SMS" }, { status: 500 })
  }
}
