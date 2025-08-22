"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface PendingTransaction {
  id: string
  userId: string
  amount: number
  recipient: string
  riskScore: number
  flags: string[]
  timestamp: string
  status: "pending" | "approved" | "blocked"
}

export function BankDashboard() {
  const [transactions, setTransactions] = useState<PendingTransaction[]>([
    {
      id: "TXN001",
      userId: "user123",
      amount: 2500,
      recipient: "27811111111",
      riskScore: 85,
      flags: ["SIM swap detected", "New recipient", "Large amount"],
      timestamp: new Date().toISOString(),
      status: "pending",
    },
    {
      id: "TXN002",
      userId: "user456",
      amount: 5000,
      recipient: "27822222222",
      riskScore: 92,
      flags: ["Device mismatch", "Suspicious destination", "Off-hours transaction"],
      timestamp: new Date(Date.now() - 300000).toISOString(),
      status: "pending",
    },
  ])

  const handleAction = (id: string, action: "approve" | "block") => {
    setTransactions((prev) =>
      prev.map((txn) => (txn.id === id ? { ...txn, status: action === "approve" ? "approved" : "blocked" } : txn)),
    )
  }

  const pendingCount = transactions.filter((t) => t.status === "pending").length

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Bank Risk Management Dashboard</h2>
        <Badge variant={pendingCount > 0 ? "destructive" : "secondary"}>{pendingCount} Pending Reviews</Badge>
      </div>

      <Alert className="border-amber-500 bg-amber-50">
        <AlertDescription>
          <strong>FraudShield Integration Active:</strong> Real-time fraud alerts from customer devices are
          automatically flagged for manual review.
        </AlertDescription>
      </Alert>

      <div className="grid gap-4">
        {transactions.map((txn) => (
          <Card
            key={txn.id}
            className={`border-l-4 ${
              txn.status === "pending"
                ? "border-l-amber-500"
                : txn.status === "approved"
                  ? "border-l-green-500"
                  : "border-l-red-500"
            }`}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Transaction {txn.id}</CardTitle>
                <div className="flex gap-2">
                  <Badge
                    variant={
                      txn.status === "pending" ? "secondary" : txn.status === "approved" ? "default" : "destructive"
                    }
                  >
                    {txn.status.toUpperCase()}
                  </Badge>
                  <Badge variant="outline" className="text-red-600">
                    Risk: {txn.riskScore}%
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Amount</p>
                  <p className="font-medium">R {txn.amount.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Recipient</p>
                  <p className="font-medium">{txn.recipient}</p>
                </div>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-2">FraudShield Flags:</p>
                <div className="flex flex-wrap gap-1">
                  {txn.flags.map((flag, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {flag}
                    </Badge>
                  ))}
                </div>
              </div>

              {txn.status === "pending" && (
                <div className="flex gap-2 pt-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 bg-transparent"
                    onClick={() => handleAction(txn.id, "approve")}
                  >
                    Approve & Release
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    className="flex-1"
                    onClick={() => handleAction(txn.id, "block")}
                  >
                    Block Transaction
                  </Button>
                </div>
              )}

              {txn.status !== "pending" && (
                <div className="pt-2">
                  <p className="text-sm text-muted-foreground">
                    Action taken:{" "}
                    {txn.status === "approved"
                      ? "Transaction approved and processed"
                      : "Transaction blocked and funds returned"}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-muted/50">
        <CardContent className="p-4">
          <h3 className="font-medium mb-2">Partnership Benefits</h3>
          <ul className="text-sm space-y-1 text-muted-foreground">
            <li>• Real-time fraud detection on customer devices</li>
            <li>• Automatic transaction holds for manual review</li>
            <li>• Reduced fraud losses and customer complaints</li>
            <li>• Enhanced security without customer friction</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
