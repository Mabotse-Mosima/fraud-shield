"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Volume2, VolumeX, Globe, Shield, Bell, User } from "lucide-react"
import { LanguageSelector } from "./language-selector"

interface SettingsPageProps {
  soundEnabled: boolean
  onSoundToggle: (enabled: boolean) => void
  language: string
  onLanguageChange: (language: string) => void
}

export function SettingsPage({ soundEnabled, onSoundToggle, language, onLanguageChange }: SettingsPageProps) {
  const playTestSound = () => {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)

    oscillator.frequency.value = 800
    oscillator.type = "sine"
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5)

    oscillator.start(audioContext.currentTime)
    oscillator.stop(audioContext.currentTime + 0.5)
  }

  return (
    <div className="p-4 space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
          <User className="w-4 h-4 text-white" />
        </div>
        <h1 className="text-xl font-semibold text-gray-900">Settings</h1>
      </div>

      {/* Language Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-emerald-600" />
            Language Preferences
          </CardTitle>
          <CardDescription>Choose your preferred language for the app interface and fraud alerts</CardDescription>
        </CardHeader>
        <CardContent>
          <LanguageSelector currentLanguage={language} onLanguageSelect={onLanguageChange} />
        </CardContent>
      </Card>

      {/* Sound Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {soundEnabled ? (
              <Volume2 className="w-5 h-5 text-emerald-600" />
            ) : (
              <VolumeX className="w-5 h-5 text-gray-400" />
            )}
            Sound Alerts
          </CardTitle>
          <CardDescription>Control audio notifications for fraud detection and security alerts</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="sound-alerts" className="text-base">
                Enable Sound Alerts
              </Label>
              <div className="text-sm text-gray-500">Play warning sounds when fraud is detected</div>
            </div>
            <Switch id="sound-alerts" checked={soundEnabled} onCheckedChange={onSoundToggle} />
          </div>

          {soundEnabled && (
            <div className="pt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={playTestSound}
                className="flex items-center gap-2 bg-transparent"
              >
                <Volume2 className="w-4 h-4" />
                Test Sound
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Security Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-emerald-600" />
            Security Preferences
          </CardTitle>
          <CardDescription>Configure your fraud protection and alert settings</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-base">Real-time Monitoring</Label>
              <div className="text-sm text-gray-500">Continuously monitor transactions for suspicious activity</div>
            </div>
            <Switch defaultChecked />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-base">SMS Scam Detection</Label>
              <div className="text-sm text-gray-500">Automatically filter and warn about phishing messages</div>
            </div>
            <Switch defaultChecked />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-base">Bank Verification</Label>
              <div className="text-sm text-gray-500">Require bank confirmation for high-risk transactions</div>
            </div>
            <Switch defaultChecked />
          </div>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-emerald-600" />
            Notifications
          </CardTitle>
          <CardDescription>Manage how you receive fraud alerts and security updates</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-base">Push Notifications</Label>
              <div className="text-sm text-gray-500">Instant alerts for suspicious activity</div>
            </div>
            <Switch defaultChecked />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-base">Weekly Security Reports</Label>
              <div className="text-sm text-gray-500">Summary of blocked threats and account activity</div>
            </div>
            <Switch defaultChecked />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
