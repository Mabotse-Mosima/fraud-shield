"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function WalletDashboard() {
  return (
    <div className="space-y-4">
      {/* Balance Card */}
      <Card className="bg-primary text-primary-foreground">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm opacity-90">Available Balance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">R 2,847.50</div>
          <p className="text-sm opacity-75 mt-1">Last updated: 2 mins ago</p>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="cursor-pointer hover:bg-accent/10 transition-colors">
          <CardContent className="p-4 text-center">
            <div className="w-12 h-12 bg-primary rounded-full mx-auto mb-2 flex items-center justify-center">
              <div className="w-6 h-6 bg-primary-foreground rounded"></div>
            </div>
            <p className="font-medium">Send Money</p>
            <p className="text-xs text-muted-foreground">Transfer funds</p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:bg-accent/10 transition-colors">
          <CardContent className="p-4 text-center">
            <div className="w-12 h-12 bg-accent rounded-full mx-auto mb-2 flex items-center justify-center">
              <div className="w-6 h-6 bg-accent-foreground rounded"></div>
            </div>
            <p className="font-medium">Buy Airtime</p>
            <p className="text-xs text-muted-foreground">Top up mobile</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Recent Activity</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between items-center">
            <div>
              <p className="font-medium text-sm">Transfer to John Doe</p>
              <p className="text-xs text-muted-foreground">Today, 2:30 PM</p>
            </div>
            <div className="text-right">
              <p className="font-medium text-sm">-R 150.00</p>
              <Badge className="bg-primary text-primary-foreground text-xs">Verified</Badge>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <div>
              <p className="font-medium text-sm">Salary Deposit</p>
              <p className="text-xs text-muted-foreground">Yesterday, 9:00 AM</p>
            </div>
            <div className="text-right">
              <p className="font-medium text-sm text-primary">+R 3,500.00</p>
              <Badge className="bg-primary text-primary-foreground text-xs">Completed</Badge>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <div>
              <p className="font-medium text-sm">Suspicious Transfer</p>
              <p className="text-xs text-muted-foreground">Yesterday, 11:45 PM</p>
            </div>
            <div className="text-right">
              <p className="font-medium text-sm">-R 2,500.00</p>
              <Badge variant="destructive" className="text-xs">
                Blocked
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
