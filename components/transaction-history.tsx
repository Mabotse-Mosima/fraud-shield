"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { mockTransactions } from "@/lib/mock-data"

interface TransactionHistoryProps {
  onFraudDetected: (alertData: any) => void
}

export function TransactionHistory({ onFraudDetected }: TransactionHistoryProps) {
  const [transactions, setTransactions] = useState(mockTransactions)
  const [filter, setFilter] = useState("all")

  const analyzeTransaction = async (transaction: any) => {
    try {
      const response = await fetch("/api/fraud-detection", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(transaction),
      })

      const result = await response.json()

      if (result.analysis.isAnomaly) {
        onFraudDetected({
          type: "transaction",
          transaction,
          analysis: result.analysis,
        })
      }
    } catch (error) {
      console.error("Error analyzing transaction:", error)
    }
  }

  const filteredTransactions = transactions.filter((tx) => {
    if (filter === "all") return true
    if (filter === "suspicious") return tx.status === "pending"
    if (filter === "completed") return tx.status === "completed"
    return true
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "default"
      case "pending":
        return "secondary"
      case "blocked":
        return "destructive"
      default:
        return "default"
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">Transaction History</h2>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="text-sm border border-border rounded-md px-2 py-1 bg-background"
        >
          <option value="all">All</option>
          <option value="completed">Completed</option>
          <option value="suspicious">Suspicious</option>
        </select>
      </div>

      <Alert className="border-accent bg-accent/10">
        <AlertDescription>
          All transactions are monitored by AI FraudShield. Suspicious activities are automatically flagged.
        </AlertDescription>
      </Alert>

      <div className="space-y-3">
        {filteredTransactions.map((transaction) => (
          <Card
            key={transaction.id}
            className={transaction.status === "pending" ? "border-secondary bg-secondary/5" : ""}
          >
            <CardContent className="p-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-medium text-sm">Transfer to {transaction.recipientName}</p>
                  <p className="text-xs text-muted-foreground">{transaction.recipient}</p>
                  <p className="text-xs text-muted-foreground">{new Date(transaction.timestamp).toLocaleString()}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-sm">-R {transaction.amount.toFixed(2)}</p>
                  <Badge variant={getStatusColor(transaction.status)} className="text-xs">
                    {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                  </Badge>
                </div>
              </div>

              {transaction.status === "pending" && (
                <div className="mt-3 pt-3 border-t border-border">
                  <Alert className="border-secondary bg-secondary/10 mb-3">
                    <AlertDescription className="text-xs">
                      <strong>FRAUD ALERT:</strong> This transaction has been flagged for suspicious activity and is
                      pending review.
                    </AlertDescription>
                  </Alert>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => analyzeTransaction(transaction)}
                      className="text-xs"
                    >
                      Review Transaction
                    </Button>
                    <Button size="sm" variant="destructive" className="text-xs">
                      Block Transaction
                    </Button>
                  </div>
                </div>
              )}

              <div className="mt-2 text-xs text-muted-foreground">Transaction ID: {transaction.id}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Demo Section */}
      <Card className="border-dashed">
        <CardHeader>
          <CardTitle className="text-sm text-muted-foreground">Demo: Add Test Transaction</CardTitle>
        </CardHeader>
        <CardContent>
          <Button
            variant="outline"
            size="sm"
            className="w-full bg-transparent"
            onClick={() => {
              const suspiciousTransaction = {
                id: `tx${Date.now()}`,
                userId: "user123",
                amount: 3000,
                recipient: "27899999999",
                recipientName: "Unknown Recipient",
                timestamp: new Date().toISOString(),
                type: "transfer",
                status: "pending",
                dailyCount: 10,
              }
              setTransactions([suspiciousTransaction, ...transactions])
            }}
          >
            Add Suspicious Transaction
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
