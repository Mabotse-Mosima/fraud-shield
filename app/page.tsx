"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { TransactionHistory } from "@/components/transaction-history"
import { SMSInbox } from "@/components/sms-inbox"
import { SafetyDashboard } from "@/components/safety-dashboard"
import { TransferForm } from "@/components/transfer-form"
import { FraudAlert } from "@/components/fraud-alert"
import { DemoGuide } from "@/components/demo-guide"
import { PitchDeck } from "@/components/pitch-deck"
import { BankDashboard } from "@/components/bank-dashboard"
import { SettingsPage } from "@/components/settings-page"
import { getTranslation } from "@/lib/translations"
import {
  Home,
  History,
  Send,
  MessageSquare,
  MoreHorizontal,
  Shield,
  AlertTriangle,
  Building2,
  Settings,
} from "lucide-react"

export default function FraudShieldApp() {
  const [activeTab, setActiveTab] = useState("home")
  const [showFraudAlert, setShowFraudAlert] = useState(false)
  const [fraudAlertData, setFraudAlertData] = useState(null)
  const [showMoreMenu, setShowMoreMenu] = useState(false)
  const [fraudsBlocked] = useState(3)
  const [isProtected, setIsProtected] = useState(true)
  const [language, setLanguage] = useState("en")
  const [soundEnabled, setSoundEnabled] = useState(true)

  const handleLanguageChange = (newLanguage: string) => {
    console.log("[v0] Language changing from", language, "to", newLanguage)
    setLanguage(newLanguage)
    console.log("[v0] Language state updated to", newLanguage)
  }

  const handleFraudDetected = (alertData: any) => {
    console.log("[v0] Fraud detected, sound enabled:", soundEnabled)

    if (soundEnabled) {
      try {
        const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
        const oscillator = audioContext.createOscillator()
        const gainNode = audioContext.createGain()

        oscillator.connect(gainNode)
        gainNode.connect(audioContext.destination)

        // Create urgent warning sound
        oscillator.frequency.value = 1000
        oscillator.type = "square"
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.8)

        oscillator.start(audioContext.currentTime)
        oscillator.stop(audioContext.currentTime + 0.8)

        console.log("[v0] Fraud alert sound played successfully")
      } catch (error) {
        console.log("[v0] Error playing fraud alert sound:", error)
      }
    }

    setFraudAlertData(alertData)
    setShowFraudAlert(true)
    setIsProtected(false)
    setTimeout(() => setIsProtected(true), 3000)
  }

  return (
    <div className="min-h-screen bg-gray-50 max-w-sm mx-auto relative">
      <header className="bg-emerald-600 text-white p-4 shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-xl">FraudShield</h1>
              <p className="text-sm opacity-90">AI-Powered Security</p>
              <p className="text-xs opacity-75">
                {language === "en"
                  ? "English"
                  : language === "zu"
                    ? "isiZulu"
                    : language === "xh"
                      ? "isiXhosa"
                      : language === "st"
                        ? "Sesotho"
                        : language === "af"
                          ? "Afrikaans"
                          : "English"}
              </p>
            </div>
          </div>
          <Badge
            variant={isProtected ? "secondary" : "destructive"}
            className={`${isProtected ? "bg-white/20 text-white" : "bg-red-500 text-white animate-pulse"} font-medium`}
          >
            {isProtected ? <>🛡 {getTranslation(language, "protectionActive")}</> : <>⚠ Risk Detected</>}
          </Badge>
        </div>
      </header>

      <main className="pb-20 px-4">
        {/* Home Page */}
        {activeTab === "home" && (
          <div className="space-y-6 pt-6">
            <Card className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="text-center">
                  <p className="text-emerald-100 text-sm mb-2">{getTranslation(language, "availableBalance")}</p>
                  <h2 className="text-4xl font-bold mb-2">R 2,847.50</h2>
                  <p className="text-emerald-200 text-xs">Updated 2 mins ago</p>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-2 gap-4">
              <Button
                size="lg"
                className="h-16 bg-blue-600 hover:bg-blue-700 text-white font-semibold"
                onClick={() => setActiveTab("transfer")}
              >
                <Send className="w-5 h-5 mr-2" />
                {getTranslation(language, "sendMoney")}
              </Button>
              <Button size="lg" className="h-16 bg-green-600 hover:bg-green-700 text-white font-semibold">
                {getTranslation(language, "buyAirtime")}
              </Button>
            </div>

            <Card className="border-emerald-200 bg-emerald-50">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-emerald-700 font-medium">Fraud Protection</p>
                    <p className="text-2xl font-bold text-emerald-800">
                      {fraudsBlocked} {getTranslation(language, "fraudsBlocked")}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-emerald-600 rounded-full flex items-center justify-center">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg border border-red-200">
                  <div>
                    <p className="font-medium text-red-800">Suspicious transfer blocked</p>
                    <p className="text-sm text-red-600">R 5,000 to unknown account</p>
                  </div>
                  <Badge variant="destructive">Blocked</Badge>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium">Transfer to Christie Mabs </p>
                    <p className="text-sm text-gray-600">R 250.00</p>
                  </div>
                  <Badge className="bg-green-600">Approved</Badge>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium">Airtime purchase</p>
                    <p className="text-sm text-gray-600">R 50.00</p>
                  </div>
                  <Badge className="bg-green-600">Approved</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* History Page */}
        {activeTab === "history" && (
          <div className="pt-6">
            <TransactionHistory onFraudDetected={handleFraudDetected} />
          </div>
        )}

        {/* Transfer Page */}
        {activeTab === "transfer" && (
          <div className="pt-6">
            <TransferForm onFraudDetected={handleFraudDetected} />
          </div>
        )}

        {/* Messages Page */}
        {activeTab === "messages" && (
          <div className="pt-6">
            <SMSInbox />
          </div>
        )}

        {/* More Menu Pages */}
        {activeTab === "alerts" && (
          <div className="pt-6 space-y-4">
            <h2 className="text-2xl font-bold">Security Alerts</h2>
            <Alert className="border-emerald-200 bg-emerald-50">
              <Shield className="h-4 w-4" />
              <AlertDescription className="text-emerald-800">
                Your account is fully protected by AI FraudShield. We monitor all transactions and communications.
              </AlertDescription>
            </Alert>
            <SafetyDashboard />
          </div>
        )}

        {/* Bank Dashboard Page */}
        {activeTab === "bank" && (
          <div className="pt-6">
            <BankDashboard />
          </div>
        )}

        {/* Settings Page */}
        {activeTab === "settings" && (
          <div className="pt-6">
            <SettingsPage
              soundEnabled={soundEnabled}
              onSoundToggle={setSoundEnabled}
              language={language}
              onLanguageChange={handleLanguageChange}
            />
          </div>
        )}

        {activeTab === "demo" && (
          <div className="pt-6">
            <DemoGuide />
          </div>
        )}

        {activeTab === "pitch" && (
          <div className="pt-6">
            <PitchDeck />
          </div>
        )}
      </main>

      <nav className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-sm bg-white border-t border-gray-200 shadow-lg">
        <div className="grid grid-cols-5 h-16">
          <button
            onClick={() => setActiveTab("home")}
            className={`flex flex-col items-center justify-center gap-1 text-xs ${
              activeTab === "home" ? "text-emerald-600" : "text-gray-500"
            }`}
          >
            <Home className="w-5 h-5" />
            {getTranslation(language, "home")}
          </button>
          <button
            onClick={() => setActiveTab("history")}
            className={`flex flex-col items-center justify-center gap-1 text-xs ${
              activeTab === "history" ? "text-emerald-600" : "text-gray-500"
            }`}
          >
            <History className="w-5 h-5" />
            {getTranslation(language, "history")}
          </button>
          <button
            onClick={() => setActiveTab("transfer")}
            className={`flex flex-col items-center justify-center gap-1 text-xs ${
              activeTab === "transfer" ? "text-emerald-600" : "text-gray-500"
            }`}
          >
            <Send className="w-5 h-5" />
            {getTranslation(language, "transfer")}
          </button>
          <button
            onClick={() => setActiveTab("messages")}
            className={`flex flex-col items-center justify-center gap-1 text-xs ${
              activeTab === "messages" ? "text-emerald-600" : "text-gray-500"
            }`}
          >
            <MessageSquare className="w-5 h-5" />
            {getTranslation(language, "messages")}
          </button>
          <button
            onClick={() => setShowMoreMenu(!showMoreMenu)}
            className={`flex flex-col items-center justify-center gap-1 text-xs ${
              showMoreMenu ? "text-emerald-600" : "text-gray-500"
            }`}
          >
            <MoreHorizontal className="w-5 h-5" />
            {getTranslation(language, "more")}
          </button>
        </div>

        {showMoreMenu && (
          <div className="absolute bottom-16 right-4 bg-white rounded-lg shadow-xl border border-gray-200 py-2 min-w-32">
            <button
              onClick={() => {
                setActiveTab("alerts")
                setShowMoreMenu(false)
              }}
              className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
            >
              <AlertTriangle className="w-4 h-4" />
              {getTranslation(language, "alerts")}
            </button>
            {/* Settings menu item */}
            <button
              onClick={() => {
                setActiveTab("settings")
                setShowMoreMenu(false)
              }}
              className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
            >
              <Settings className="w-4 h-4" />
              {getTranslation(language, "settings")}
            </button>
            {/* Bank Dashboard Menu Item */}
            <button
              onClick={() => {
                setActiveTab("bank")
                setShowMoreMenu(false)
              }}
              className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
            >
              <Building2 className="w-4 h-4" />
              {getTranslation(language, "bankView")}
            </button>
            <button
              onClick={() => {
                setActiveTab("demo")
                setShowMoreMenu(false)
              }}
              className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50"
            >
              🎯 {getTranslation(language, "demo")}
            </button>
            <button
              onClick={() => {
                setActiveTab("pitch")
                setShowMoreMenu(false)
              }}
              className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50"
            >
              📊 {getTranslation(language, "pitch")}
            </button>
          </div>
        )}
      </nav>

      {showFraudAlert && fraudAlertData && (
        <div>
          <FraudAlert
            alertData={fraudAlertData}
            onClose={() => setShowFraudAlert(false)}
            onApprove={() => {
              setShowFraudAlert(false)
            }}
            onBlock={() => {
              setShowFraudAlert(false)
            }}
            language={language}
          />
        </div>
      )}
    </div>
  )
}
