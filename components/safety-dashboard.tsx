"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

export function SafetyDashboard() {
  return (
    <Card className="border-accent">
      <CardHeader>
        <CardTitle className="text-base flex items-center justify-between">
          FraudShield Safety Score
          <Badge className="bg-primary text-primary-foreground">85/100</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Progress value={85} className="h-2" />

        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-primary">12</p>
            <p className="text-xs text-muted-foreground">Frauds Blocked</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-accent">8</p>
            <p className="text-xs text-muted-foreground">Scam SMS Detected</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-secondary">4</p>
            <p className="text-xs text-muted-foreground">SIM Swaps Prevented</p>
          </div>
        </div>

        <div className="bg-accent/10 p-3 rounded-lg">
          <p className="text-sm font-medium text-accent">Protection Active</p>
          <p className="text-xs text-muted-foreground">AI monitoring all transactions and communications</p>
        </div>
      </CardContent>
    </Card>
  )
}
