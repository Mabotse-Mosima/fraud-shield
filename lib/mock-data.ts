// Mock transaction data for demo
export const mockTransactions = [
  {
    id: "tx001",
    userId: "user123",
    amount: 150,
    recipient: "27821234567",
    recipientName: "John Doe",
    timestamp: new Date("2024-01-20T14:30:00").toISOString(),
    type: "transfer",
    status: "completed",
    dailyCount: 2,
    location: "Cape Town, SA",
  },
  {
    id: "tx002",
    userId: "user123",
    amount: 2500, // Suspicious - high amount
    recipient: "27811111111", // Suspicious - new recipient
    recipientName: "Unknown User",
    timestamp: new Date("2024-01-20T23:45:00").toISOString(), // Suspicious - late hour
    type: "transfer",
    status: "pending",
    dailyCount: 8, // Suspicious - high frequency
    location: "Lagos, Nigeria", // Suspicious - different country
  },
  {
    id: "tx003",
    userId: "user123",
    amount: 50,
    recipient: "27829876543",
    recipientName: "Jane Smith",
    timestamp: new Date("2024-01-20T10:15:00").toISOString(),
    type: "transfer",
    status: "completed",
    dailyCount: 1,
    location: "Cape Town, SA",
  },
  {
    id: "tx004",
    userId: "user123",
    amount: 5000, // Very suspicious - very high amount
    recipient: "254700000000", // Kenyan number - cross-border
    recipientName: "Investment Opportunity",
    timestamp: new Date("2024-01-20T02:30:00").toISOString(), // Very suspicious - very late
    type: "transfer",
    status: "blocked",
    dailyCount: 12,
    location: "Nairobi, Kenya",
  },
  {
    id: "tx005",
    userId: "user123",
    amount: 300,
    recipient: "27831234567",
    recipientName: "Grocery Store",
    timestamp: new Date("2024-01-19T18:20:00").toISOString(),
    type: "payment",
    status: "completed",
    dailyCount: 3,
    location: "Cape Town, SA",
  },
]

// Mock SMS data for demo
export const mockSMSMessages = [
  {
    id: "sms001",
    sender: "FNB",
    text: "Your account balance is R1,250.50. Last transaction: R150 to John Doe.",
    timestamp: new Date("2024-01-20T14:35:00").toISOString(),
    classification: "SAFE",
  },
  {
    id: "sms002",
    sender: "Security-Alert",
    text: "URGENT: Your account has been blocked due to suspicious activity. Click here to verify: http://fake-bank.com/verify",
    timestamp: new Date("2024-01-20T15:20:00").toISOString(),
    classification: "SCAM",
  },
  {
    id: "sms003",
    sender: "MTN-Promo",
    text: "Congratulations! You have won R50,000 in our lottery. Reply with your banking details to claim your prize now!",
    timestamp: new Date("2024-01-20T16:10:00").toISOString(),
    classification: "SCAM",
  },
  {
    id: "sms004",
    sender: "SARS-Refund",
    text: "You are eligible for a tax refund of R3,500. Click here to claim: http://fake-sars.co.za/refund",
    timestamp: new Date("2024-01-20T11:45:00").toISOString(),
    classification: "SCAM",
  },
  {
    id: "sms005",
    sender: "Capitec",
    text: "Your card ending in 1234 was used for R89.50 at Pick n Pay. Available balance: R2,847.50",
    timestamp: new Date("2024-01-20T12:15:00").toISOString(),
    classification: "SAFE",
  },
  {
    id: "sms006",
    sender: "COVID-Relief",
    text: "Government COVID relief fund available. Claim your R1,200 grant immediately before it expires: http://fake-gov.za/covid",
    timestamp: new Date("2024-01-20T09:30:00").toISOString(),
    classification: "SCAM",
  },
  {
    id: "sms007",
    sender: "Vodacom",
    text: "Your data bundle expires in 2 days. Renew now to avoid interruption. Dial *135# or visit vodacom.co.za",
    timestamp: new Date("2024-01-20T08:00:00").toISOString(),
    classification: "SAFE",
  },
  {
    id: "sms008",
    sender: "WhatsApp-Security",
    text: "Your WhatsApp account will be suspended. Verify your number immediately: http://fake-whatsapp.com/verify",
    timestamp: new Date("2024-01-19T20:15:00").toISOString(),
    classification: "SCAM",
  },
]

// Mock device info for SIM swap detection
export const mockDeviceInfo = {
  normal: {
    imei: "123456789012345",
    simId: "SIM789012345",
    deviceModel: "Samsung Galaxy S21",
    lastSeen: new Date().toISOString(),
  },
  suspicious: {
    imei: "999888777666555", // Different IMEI
    simId: "SIM111222333", // Different SIM
    deviceModel: "iPhone 13",
    lastSeen: new Date().toISOString(),
  },
}

// User safety scores for gamification
export const mockUserStats = {
  user123: {
    safetyScore: 85,
    fraudsBlocked: 12,
    scamSMSDetected: 8,
    suspiciousTransactionsBlocked: 4,
    simSwapAttempts: 2,
    lastUpdated: new Date().toISOString(),
    totalSavings: 15750, // Amount saved from blocked frauds
    riskLevel: "LOW",
    accountAge: "2 years",
    location: "Cape Town, South Africa",
  },
}

// Comprehensive demo scenarios for hackathon presentation
export const demoScenarios = [
  {
    id: "scenario1",
    title: "Normal Transaction",
    description: "Regular transfer to a known contact during normal hours",
    transaction: {
      userId: "user123",
      amount: 200,
      recipient: "27821234567",
      recipientName: "John Doe",
      timestamp: new Date().toISOString(),
      dailyCount: 2,
    },
    expectedResult: "APPROVED",
    riskFactors: [],
  },
  {
    id: "scenario2",
    title: "High Amount Fraud",
    description: "Large transfer to unknown recipient at unusual time",
    transaction: {
      userId: "user123",
      amount: 5000,
      recipient: "27899999999",
      recipientName: "Unknown Person",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago (late night)
      dailyCount: 8,
    },
    expectedResult: "BLOCKED",
    riskFactors: ["High amount", "Unknown recipient", "Unusual time", "High frequency"],
  },
  {
    id: "scenario3",
    title: "SIM Swap Attack",
    description: "Transaction attempt after device change",
    deviceInfo: {
      imei: "999888777666555",
      simId: "SIM111222333",
      deviceModel: "iPhone 13",
      lastSeen: new Date().toISOString(),
    },
    expectedResult: "BLOCKED",
    riskFactors: ["Device IMEI changed", "SIM card replaced", "Unrecognized device"],
  },
  {
    id: "scenario4",
    title: "Phishing SMS Detection",
    description: "Fake bank SMS with malicious link",
    sms: {
      sender: "FNB-Security",
      text: "URGENT: Suspicious activity detected. Verify your account immediately: http://fake-fnb.co.za/verify or your account will be suspended.",
    },
    expectedResult: "SCAM",
    riskFactors: ["Suspicious pattern: urgent", "Contains suspicious links", "Creates false urgency"],
  },
]

// African fraud statistics for pitch presentation
export const fraudStatistics = {
  southAfrica: {
    annualLoss: "R3.3 billion",
    simSwapCases: "36,000+ cases in 2023",
    bankingFraudIncrease: "15% year-over-year",
    mobileMoneyUsers: "28 million users",
  },
  africa: {
    mobileMoneyAccounts: "548 million accounts",
    transactionValue: "$495 billion annually",
    fraudGrowthRate: "25% annually",
    unbankedPopulation: "57% of adults",
  },
  fraudTypes: [
    { type: "SIM Swap", percentage: 35, impact: "High" },
    { type: "Phishing SMS", percentage: 28, impact: "Medium" },
    { type: "Social Engineering", percentage: 22, impact: "High" },
    { type: "Account Takeover", percentage: 15, impact: "Critical" },
  ],
}

// Demo flow for hackathon presentation
export const demoFlow = [
  {
    step: 1,
    title: "Welcome to FraudShield",
    description: "AI-powered mobile banking security for Africa",
    action: "Show dashboard with safety score",
    duration: "30 seconds",
  },
  {
    step: 2,
    title: "Normal Transaction",
    description: "Demonstrate a regular transfer that gets approved",
    action: "Process normal transaction",
    duration: "45 seconds",
  },
  {
    step: 3,
    title: "Fraud Detection",
    description: "Show suspicious transaction being blocked",
    action: "Trigger fraud alert popup",
    duration: "60 seconds",
  },
  {
    step: 4,
    title: "SMS Phishing Filter",
    description: "Demonstrate scam SMS detection",
    action: "Analyze phishing SMS",
    duration: "45 seconds",
  },
  {
    step: 5,
    title: "SIM Swap Protection",
    description: "Show device change detection",
    action: "Simulate SIM swap attempt",
    duration: "30 seconds",
  },
  {
    step: 6,
    title: "Impact & Statistics",
    description: "Show fraud prevention statistics",
    action: "Display safety dashboard",
    duration: "30 seconds",
  },
]
