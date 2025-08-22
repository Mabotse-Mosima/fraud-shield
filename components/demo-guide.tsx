"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { demoScenarios, demoFlow, fraudStatistics } from "@/lib/mock-data"

export function DemoGuide() {
  const [currentStep, setCurrentStep] = useState(0)
  const [isRunningDemo, setIsRunningDemo] = useState(false)

  const runDemoScenario = async (scenarioId: string) => {
    setIsRunningDemo(true)
    const scenario = demoScenarios.find((s) => s.id === scenarioId)
    if (!scenario) return

    // Simulate API calls based on scenario type
    if (scenario.transaction) {
      const response = await fetch("/api/fraud-detection", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(scenario.transaction),
      })
      const result = await response.json()
      console.log(`[v0] Demo scenario ${scenarioId} result:`, result)
    }

    if (scenario.sms) {
      const response = await fetch("/api/sms-filter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ smsText: scenario.sms.text, sender: scenario.sms.sender }),
      })
      const result = await response.json()
      console.log(`[v0] SMS analysis result:`, result)
    }

    if (scenario.deviceInfo) {
      const response = await fetch("/api/sim-detection", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ deviceInfo: scenario.deviceInfo, userId: "user123" }),
      })
      const result = await response.json()
      console.log(`[v0] SIM swap detection result:`, result)
    }

    setIsRunningDemo(false)
  }

  const nextStep = () => {
    if (currentStep < demoFlow.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  return (
    <div className="space-y-6">
      <Card className="border-primary bg-primary/5">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Hackathon Demo Guide
            <Badge className="bg-primary text-primary-foreground">AI FraudShield</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Alert className="border-accent bg-accent/10 mb-4">
            <AlertDescription>
              This guide helps judges experience the full AI FraudShield demonstration. Follow the steps to see fraud
              detection in action.
            </AlertDescription>
          </Alert>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-medium">Demo Progress</h3>
              <span className="text-sm text-muted-foreground">
                Step {currentStep + 1} of {demoFlow.length}
              </span>
            </div>
            <Progress value={((currentStep + 1) / demoFlow.length) * 100} className="h-2" />

            <Card className="border-accent">
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-3">
                  <h4 className="font-medium">{demoFlow[currentStep].title}</h4>
                  <Badge variant="outline">{demoFlow[currentStep].duration}</Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-3">{demoFlow[currentStep].description}</p>
                <p className="text-sm font-medium">Action: {demoFlow[currentStep].action}</p>
              </CardContent>
            </Card>

            <div className="flex gap-2">
              <Button variant="outline" onClick={prevStep} disabled={currentStep === 0}>
                Previous
              </Button>
              <Button onClick={nextStep} disabled={currentStep === demoFlow.length - 1} className="flex-1">
                Next Step
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Demo Scenarios */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Interactive Demo Scenarios</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {demoScenarios.map((scenario) => (
            <Card key={scenario.id} className="border-dashed">
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-medium text-sm">{scenario.title}</h4>
                  <Badge
                    variant={scenario.expectedResult === "APPROVED" ? "default" : "destructive"}
                    className="text-xs"
                  >
                    {scenario.expectedResult}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground mb-3">{scenario.description}</p>
                {scenario.riskFactors.length > 0 && (
                  <div className="mb-3">
                    <p className="text-xs font-medium mb-1">Risk Factors:</p>
                    <div className="flex flex-wrap gap-1">
                      {scenario.riskFactors.map((factor, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {factor}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => runDemoScenario(scenario.id)}
                  disabled={isRunningDemo}
                  className="w-full"
                >
                  {isRunningDemo ? "Running..." : "Test Scenario"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>

      {/* Fraud Statistics */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">African Fraud Statistics</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="font-medium text-sm">South Africa</h4>
              <div className="space-y-1 text-xs">
                <p>
                  Annual Loss:{" "}
                  <span className="font-medium text-destructive">{fraudStatistics.southAfrica.annualLoss}</span>
                </p>
                <p>
                  SIM Swap Cases: <span className="font-medium">{fraudStatistics.southAfrica.simSwapCases}</span>
                </p>
                <p>
                  Banking Fraud:{" "}
                  <span className="font-medium text-destructive">
                    +{fraudStatistics.southAfrica.bankingFraudIncrease}
                  </span>
                </p>
              </div>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium text-sm">Africa</h4>
              <div className="space-y-1 text-xs">
                <p>
                  Mobile Money:{" "}
                  <span className="font-medium text-primary">{fraudStatistics.africa.mobileMoneyAccounts}</span>
                </p>
                <p>
                  Transaction Value:{" "}
                  <span className="font-medium text-primary">{fraudStatistics.africa.transactionValue}</span>
                </p>
                <p>
                  Fraud Growth:{" "}
                  <span className="font-medium text-destructive">+{fraudStatistics.africa.fraudGrowthRate}</span>
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-medium text-sm">Fraud Types</h4>
            {fraudStatistics.fraudTypes.map((fraud, index) => (
              <div key={index} className="flex justify-between items-center text-xs">
                <span>{fraud.type}</span>
                <div className="flex items-center gap-2">
                  <span className="font-medium">{fraud.percentage}%</span>
                  <Badge
                    variant={
                      fraud.impact === "Critical" ? "destructive" : fraud.impact === "High" ? "secondary" : "outline"
                    }
                    className="text-xs"
                  >
                    {fraud.impact}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
