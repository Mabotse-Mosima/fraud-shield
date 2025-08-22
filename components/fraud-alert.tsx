"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { getTranslation } from "@/lib/translations"

interface FraudAlertProps {
  alertData: any
  onClose: () => void
  onApprove: () => void
  onBlock: () => void
  language: string
}

export function FraudAlert({ alertData, onClose, onApprove, onBlock, language }: FraudAlertProps) {
  const { analysis, transaction } = alertData
  const [showBankConfirmation, setShowBankConfirmation] = useState(false)

  const handleApprove = () => {
    if (analysis.riskScore > 70) {
      setShowBankConfirmation(true)
    } else {
      onApprove()
    }
  }

  if (showBankConfirmation) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
        <Card className="w-full max-w-md border-amber-500">
          <CardHeader className="bg-amber-500 text-white">
            <CardTitle>{getTranslation(language, "bankVerificationRequired")}</CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-4">
            <Alert className="border-amber-500 bg-amber-50">
              <AlertDescription>
                <strong>{getTranslation(language, "highRiskTransferBlocked")}</strong>
                <br />
                {getTranslation(language, "bankMustVerify")}
              </AlertDescription>
            </Alert>

            <div className="space-y-3">
              <div className="bg-muted p-3 rounded-lg">
                <h4 className="font-medium mb-2">{getTranslation(language, "nextSteps")}</h4>
                <ul className="text-sm space-y-1">
                  <li>{getTranslation(language, "visitBranchWithID")}</li>
                  <li>{getTranslation(language, "callFraudHotline")}</li>
                  <li>{getTranslation(language, "useBiometricVerification")}</li>
                </ul>
              </div>

              <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                <p className="text-sm">
                  <strong>{getTranslation(language, "bankStatus")}</strong>{" "}
                  {getTranslation(language, "transactionHeldForReview")}
                  <br />
                  {getTranslation(language, "fundsRemainSecure")}
                </p>
              </div>
            </div>

            <Button className="w-full" onClick={onClose}>
              {getTranslation(language, "iUnderstand")}
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-md border-destructive">
        <CardHeader className="bg-destructive text-destructive-foreground">
          <CardTitle className="flex items-center justify-between">
            {getTranslation(language, "fraudShieldAlert")}
            <Badge variant="secondary" className="bg-destructive-foreground text-destructive">
              {getTranslation(language, "risk")}: {analysis.riskScore}%
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 space-y-4">
          <Alert className="border-destructive bg-destructive/10">
            <AlertDescription>
              <strong>{getTranslation(language, "suspiciousActivityDetected")}</strong>
              <br />
              {getTranslation(language, "transactionFlaggedByAI")}
            </AlertDescription>
          </Alert>

          <div className="space-y-2">
            <h4 className="font-medium">{getTranslation(language, "transactionDetails")}</h4>
            <div className="bg-muted p-3 rounded-lg space-y-1 text-sm">
              <p>
                <strong>{getTranslation(language, "amount")}:</strong> R {transaction.amount}
              </p>
              <p>
                <strong>{getTranslation(language, "recipient")}:</strong> {transaction.recipient}
              </p>
              <p>
                <strong>{getTranslation(language, "reference")}:</strong> {transaction.reference || "None"}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-medium">{getTranslation(language, "riskFactors")}</h4>
            <ul className="space-y-1">
              {analysis.reasons.map((reason: string, index: number) => (
                <li key={index} className="text-sm flex items-center gap-2">
                  <div className="w-2 h-2 bg-destructive rounded-full"></div>
                  {getTranslation(language, reason)}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
            <p className="text-sm">
              <strong>{getTranslation(language, "bankProtectionActive")}</strong>{" "}
              {getTranslation(language, "bankWillHoldTransaction")}
            </p>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" className="flex-1 bg-transparent" onClick={handleApprove}>
              {analysis.riskScore > 70
                ? getTranslation(language, "requestBankApproval")
                : getTranslation(language, "approveTransaction")}
            </Button>
            <Button variant="destructive" className="flex-1" onClick={onBlock}>
              {getTranslation(language, "blockTransaction")}
            </Button>
          </div>

          <Button variant="ghost" className="w-full" onClick={onClose}>
            {getTranslation(language, "cancel")}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
