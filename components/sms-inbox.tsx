"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Textarea } from "@/components/ui/textarea"
import { mockSMSMessages } from "@/lib/mock-data"

interface SMSMessage {
  id: string
  sender: string
  text: string
  timestamp: string
  classification?: "SAFE" | "SUSPICIOUS" | "SCAM"
  suspicionScore?: number
  flags?: string[]
}

export function SMSInbox() {
  const [messages, setMessages] = useState<SMSMessage[]>(mockSMSMessages)
  const [newSMS, setNewSMS] = useState({ sender: "", text: "" })
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const analyzeSMS = async (sender: string, text: string) => {
    setIsAnalyzing(true)
    try {
      const response = await fetch("/api/sms-filter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ smsText: text, sender }),
      })

      const result = await response.json()
      return result.analysis
    } catch (error) {
      console.error("Error analyzing SMS:", error)
      return { classification: "SAFE", suspicionScore: 0, flags: [] }
    } finally {
      setIsAnalyzing(false)
    }
  }

  const handleTestSMS = async () => {
    if (!newSMS.sender || !newSMS.text) return

    const analysis = await analyzeSMS(newSMS.sender, newSMS.text)

    const newMessage: SMSMessage = {
      id: `sms${Date.now()}`,
      sender: newSMS.sender,
      text: newSMS.text,
      timestamp: new Date().toISOString(),
      classification: analysis.classification,
      suspicionScore: analysis.suspicionScore,
      flags: analysis.flags,
    }

    setMessages([newMessage, ...messages])
    setNewSMS({ sender: "", text: "" })
  }

  const getClassificationColor = (classification: string) => {
    switch (classification) {
      case "SCAM":
        return "destructive"
      case "SUSPICIOUS":
        return "secondary"
      default:
        return "default"
    }
  }

  const getClassificationBg = (classification: string) => {
    switch (classification) {
      case "SCAM":
        return "bg-destructive/10 border-destructive"
      case "SUSPICIOUS":
        return "bg-secondary/10 border-secondary"
      default:
        return "bg-primary/10 border-primary"
    }
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">SMS Security Center</h2>

      <Alert className="border-accent bg-accent/10">
        <AlertDescription>
          AI FraudShield automatically scans all SMS messages for phishing attempts and scams.
        </AlertDescription>
      </Alert>

      {/* Test SMS Form */}
      <Card className="border-dashed">
        <CardHeader>
          <CardTitle className="text-base">Test SMS Phishing Detection</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="sender">Sender</Label>
            <Input
              id="sender"
              placeholder="e.g., Security-Alert, FNB, Unknown"
              value={newSMS.sender}
              onChange={(e) => setNewSMS({ ...newSMS, sender: e.target.value })}
            />
          </div>

          <div>
            <Label htmlFor="message">SMS Message</Label>
            <Textarea
              id="message"
              placeholder="Enter SMS text to analyze..."
              value={newSMS.text}
              onChange={(e) => setNewSMS({ ...newSMS, text: e.target.value })}
              rows={3}
            />
          </div>

          <Button onClick={handleTestSMS} disabled={isAnalyzing || !newSMS.sender || !newSMS.text} className="w-full">
            {isAnalyzing ? "Analyzing..." : "Analyze SMS"}
          </Button>

          {/* Quick Test Buttons */}
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                setNewSMS({
                  sender: "Security-Alert",
                  text: "URGENT: Your account has been blocked due to suspicious activity. Click here to verify: http://fake-bank.com/verify",
                })
              }
            >
              Load Scam SMS
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                setNewSMS({
                  sender: "FNB",
                  text: "Your account balance is R1,250.50. Last transaction: R150 to John Doe.",
                })
              }
            >
              Load Safe SMS
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* SMS Messages */}
      <div className="space-y-3">
        <h3 className="font-medium">Recent Messages</h3>
        {messages.map((message) => (
          <Card key={message.id} className={getClassificationBg(message.classification || "SAFE")}>
            <CardContent className="p-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-medium text-sm">{message.sender}</p>
                  <p className="text-xs text-muted-foreground">{new Date(message.timestamp).toLocaleString()}</p>
                </div>
                <Badge variant={getClassificationColor(message.classification || "SAFE")}>
                  {message.classification || "SAFE"}
                </Badge>
              </div>

              <p className="text-sm mb-3">{message.text}</p>

              {message.classification === "SCAM" && (
                <Alert className="border-destructive bg-destructive/10 mb-3">
                  <AlertDescription className="text-xs">
                    <strong>SCAM DETECTED:</strong> This message contains suspicious patterns. Do not click any links or
                    provide personal information.
                  </AlertDescription>
                </Alert>
              )}

              {message.classification === "SUSPICIOUS" && (
                <Alert className="border-secondary bg-secondary/10 mb-3">
                  <AlertDescription className="text-xs">
                    <strong>SUSPICIOUS:</strong> This message has been flagged for review. Exercise caution.
                  </AlertDescription>
                </Alert>
              )}

              {message.flags && message.flags.length > 0 && (
                <div className="space-y-1">
                  <p className="text-xs font-medium">Risk Factors:</p>
                  {message.flags.map((flag, index) => (
                    <div key={index} className="flex items-center gap-2 text-xs">
                      <div className="w-1.5 h-1.5 bg-destructive rounded-full"></div>
                      {flag}
                    </div>
                  ))}
                </div>
              )}

              {message.suspicionScore !== undefined && (
                <div className="mt-2 pt-2 border-t border-border">
                  <p className="text-xs text-muted-foreground">
                    Risk Score: <span className="font-medium">{message.suspicionScore}%</span>
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
