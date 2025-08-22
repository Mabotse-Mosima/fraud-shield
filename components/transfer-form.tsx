"use client"

import type React from "react"
import { getTranslation } from "@/lib/translations"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface TransferFormProps {
  onFraudDetected: (alertData: any) => void
  language?: string
}

export function TransferForm({ onFraudDetected, language = "en" }: TransferFormProps) {
  const [formData, setFormData] = useState({
    recipient: "",
    amount: "",
    reference: "",
  })
  const [isProcessing, setIsProcessing] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)

    // Simulate API call to fraud detection
    const transaction = {
      userId: "user123",
      amount: Number.parseFloat(formData.amount),
      recipient: formData.recipient,
      timestamp: new Date().toISOString(),
      dailyCount: 3,
    }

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
          transaction: formData,
          analysis: result.analysis,
        })
      } else {
        // Process successful transaction
        alert("Transfer completed successfully!")
        setFormData({ recipient: "", amount: "", reference: "" })
      }
    } catch (error) {
      console.error("Error processing transfer:", error)
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">{getTranslation(language, "transferMoney")}</h2>

      <Alert className="border-accent bg-accent/10">
        <AlertDescription>
          All transfers are protected by AI FraudShield. Suspicious transactions will be flagged for verification.
        </AlertDescription>
      </Alert>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">{getTranslation(language, "transferDetails")}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="recipient">{getTranslation(language, "recipientNumber")}</Label>
              <Input
                id="recipient"
                type="tel"
                placeholder="27821234567"
                value={formData.recipient}
                onChange={(e) => setFormData({ ...formData, recipient: e.target.value })}
                required
              />
            </div>

            <div>
              <Label htmlFor="amount">{getTranslation(language, "amount")} (R)</Label>
              <Input
                id="amount"
                type="number"
                placeholder="0.00"
                step="0.01"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                required
              />
            </div>

            <div>
              <Label htmlFor="reference">{getTranslation(language, "reference")} (Optional)</Label>
              <Input
                id="reference"
                placeholder="Payment for..."
                value={formData.reference}
                onChange={(e) => setFormData({ ...formData, reference: e.target.value })}
              />
            </div>

            <Button type="submit" className="w-full bg-primary text-primary-foreground" disabled={isProcessing}>
              {isProcessing ? "Processing..." : getTranslation(language, "sendTransfer")}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Demo Buttons for Testing */}
      <Card className="border-dashed">
        <CardHeader>
          <CardTitle className="text-sm text-muted-foreground">Demo: Test Fraud Detection</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <Button
            variant="outline"
            size="sm"
            className="w-full bg-transparent"
            onClick={() => {
              setFormData({
                recipient: "27811111111",
                amount: "2500",
                reference: "Suspicious transfer",
              })
            }}
          >
            Load Suspicious Transaction
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="w-full bg-transparent"
            onClick={() => {
              setFormData({
                recipient: "27821234567",
                amount: "150",
                reference: "Normal transfer",
              })
            }}
          >
            Load Normal Transaction
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
