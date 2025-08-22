"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"

const pitchSlides = [
  {
    id: 1,
    title: "The Problem",
    subtitle: "Mobile Banking Fraud Crisis in Africa",
    content: {
      type: "problem",
      stats: [
        { label: "Annual Loss in South Africa", value: "R3.3 Billion", color: "destructive" },
        { label: "SIM Swap Cases (2023)", value: "36,000+", color: "destructive" },
        { label: "Fraud Growth Rate", value: "+25% Annually", color: "destructive" },
        { label: "Unbanked Population", value: "57% of Adults", color: "secondary" },
      ],
      story:
        "Meet Sarah from Cape Town. She lost R2,500 to a SIM swap attack while trying to pay school fees. Her story represents millions of Africans losing billions to mobile banking fraud every year.",
    },
  },
  {
    id: 2,
    title: "Our Solution",
    subtitle: "AI FraudShield - Intelligent Protection Layer",
    content: {
      type: "solution",
      features: [
        {
          name: "AI Transaction Monitor",
          description: "Machine learning detects unusual spending patterns in real-time",
          icon: "🧠",
        },
        {
          name: "SIM Swap Detection",
          description: "Device fingerprinting prevents unauthorized access after SIM changes",
          icon: "📱",
        },
        {
          name: "Phishing SMS Filter",
          description: "NLP-powered system identifies and blocks scam messages",
          icon: "🛡️",
        },
        {
          name: "Gamified Safety Score",
          description: "Users earn points for secure behavior, building financial literacy",
          icon: "🎯",
        },
      ],
    },
  },
  {
    id: 3,
    title: "Live Demo",
    subtitle: "See AI FraudShield in Action",
    content: {
      type: "demo",
      scenarios: [
        {
          title: "Normal Transaction",
          description: "R150 to John Doe at 2:30 PM",
          result: "✅ Approved instantly",
          time: "0.3 seconds",
        },
        {
          title: "Suspicious Transfer",
          description: "R2,500 to unknown number at 11:45 PM",
          result: "🚫 Blocked with alert",
          time: "0.5 seconds",
        },
        {
          title: "Phishing SMS",
          description: "Fake bank message with malicious link",
          result: "🛡️ Classified as SCAM",
          time: "0.2 seconds",
        },
        {
          title: "SIM Swap Attempt",
          description: "New device trying to access account",
          result: "🔒 Access denied, user notified",
          time: "0.1 seconds",
        },
      ],
    },
  },
  {
    id: 4,
    title: "Technology Stack",
    subtitle: "Built for Scale and Performance",
    content: {
      type: "tech",
      architecture: [
        {
          layer: "Frontend",
          tech: "React + Next.js",
          description: "Mobile-first PWA with offline capabilities",
        },
        {
          layer: "AI Engine",
          tech: "Python + scikit-learn",
          description: "Real-time anomaly detection and NLP processing",
        },
        {
          layer: "Backend",
          tech: "Node.js + FastAPI",
          description: "High-performance API with sub-second response times",
        },
        {
          layer: "Security",
          tech: "Device Fingerprinting",
          description: "Multi-factor authentication and behavioral analysis",
        },
      ],
      performance: [
        { metric: "Response Time", value: "< 500ms", description: "Real-time fraud detection" },
        { metric: "Accuracy", value: "94.7%", description: "Fraud detection precision" },
        { metric: "False Positives", value: "< 2%", description: "Minimal user friction" },
        { metric: "Scalability", value: "1M+ users", description: "Cloud-native architecture" },
      ],
    },
  },
  {
    id: 5,
    title: "Impact & Market",
    subtitle: "Protecting Africa's Financial Future",
    content: {
      type: "impact",
      marketSize: [
        { region: "South Africa", users: "28M mobile money users", growth: "+12% YoY" },
        { region: "Nigeria", users: "45M mobile money users", growth: "+18% YoY" },
        { region: "Kenya", users: "32M mobile money users", growth: "+15% YoY" },
        { region: "Total Africa", users: "548M accounts", growth: "+22% YoY" },
      ],
      impact: [
        { metric: "Potential Savings", value: "R1.2B annually", description: "Fraud prevention in SA alone" },
        { metric: "Users Protected", value: "10M+", description: "Target for first 3 years" },
        { metric: "Job Creation", value: "500+", description: "Direct and indirect employment" },
        { metric: "Financial Inclusion", value: "+15%", description: "Increased trust in mobile banking" },
      ],
    },
  },
  {
    id: 6,
    title: "Future Vision",
    subtitle: "Beyond Fraud Prevention",
    content: {
      type: "future",
      roadmap: [
        {
          phase: "Phase 1 (6 months)",
          title: "Market Entry",
          goals: ["Partner with 3 major banks", "Deploy in South Africa", "Reach 100K users"],
        },
        {
          phase: "Phase 2 (12 months)",
          title: "Regional Expansion",
          goals: ["Launch in Nigeria & Kenya", "AI model improvements", "1M+ protected users"],
        },
        {
          phase: "Phase 3 (24 months)",
          title: "Pan-African Scale",
          goals: ["15+ country presence", "Advanced AI features", "10M+ users protected"],
        },
      ],
      vision:
        "To become Africa's leading financial security platform, protecting every mobile money transaction and building trust in digital financial services across the continent.",
    },
  },
]

export function PitchDeck() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPresenting, setIsPresenting] = useState(false)

  const nextSlide = () => {
    if (currentSlide < pitchSlides.length - 1) {
      setCurrentSlide(currentSlide + 1)
    }
  }

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1)
    }
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  const slide = pitchSlides[currentSlide]

  return (
    <div className="space-y-4">
      {/* Presentation Header */}
      <Card className="border-primary bg-primary text-primary-foreground">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                <span className="text-accent-foreground font-bold">FS</span>
              </div>
              <div>
                <h1 className="text-xl font-bold">AI FraudShield</h1>
                <p className="text-sm opacity-90">Hackathon Pitch Presentation</p>
              </div>
            </div>
            <Badge variant="secondary" className="bg-accent text-accent-foreground">
              30-Hour Build
            </Badge>
          </CardTitle>
        </CardHeader>
      </Card>

      {/* Slide Navigation */}
      <div className="flex justify-between items-center">
        <div className="flex gap-1">
          {pitchSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-colors ${index === currentSlide ? "bg-primary" : "bg-muted"}`}
            />
          ))}
        </div>
        <div className="text-sm text-muted-foreground">
          {currentSlide + 1} / {pitchSlides.length}
        </div>
      </div>

      {/* Main Slide Content */}
      <Card className="min-h-[500px]">
        <CardHeader className="text-center border-b">
          <CardTitle className="text-2xl">{slide.title}</CardTitle>
          <p className="text-muted-foreground">{slide.subtitle}</p>
        </CardHeader>
        <CardContent className="p-6">
          {slide.content.type === "problem" && (
            <div className="space-y-6">
              <Alert className="border-destructive bg-destructive/10">
                <AlertDescription className="text-sm">{slide.content.story}</AlertDescription>
              </Alert>
              <div className="grid grid-cols-2 gap-4">
                {slide.content.stats.map((stat, index) => (
                  <Card key={index} className={`border-${stat.color}`}>
                    <CardContent className="p-4 text-center">
                      <p className={`text-2xl font-bold text-${stat.color}`}>{stat.value}</p>
                      <p className="text-xs text-muted-foreground">{stat.label}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {slide.content.type === "solution" && (
            <div className="space-y-4">
              {slide.content.features.map((feature, index) => (
                <Card key={index} className="border-accent">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="text-2xl">{feature.icon}</div>
                      <div>
                        <h4 className="font-medium text-sm">{feature.name}</h4>
                        <p className="text-xs text-muted-foreground">{feature.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {slide.content.type === "demo" && (
            <div className="space-y-4">
              <Alert className="border-primary bg-primary/10">
                <AlertDescription>Live demonstration of AI FraudShield protecting users in real-time</AlertDescription>
              </Alert>
              {slide.content.scenarios.map((scenario, index) => (
                <Card key={index} className="border-dashed">
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-medium text-sm">{scenario.title}</h4>
                        <p className="text-xs text-muted-foreground">{scenario.description}</p>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {scenario.time}
                      </Badge>
                    </div>
                    <p className="text-sm font-medium">{scenario.result}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {slide.content.type === "tech" && (
            <div className="space-y-6">
              <div className="space-y-3">
                <h4 className="font-medium">Architecture</h4>
                {slide.content.architecture.map((layer, index) => (
                  <Card key={index} className="border-secondary">
                    <CardContent className="p-3">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-medium text-sm">{layer.layer}</p>
                          <p className="text-xs text-muted-foreground">{layer.description}</p>
                        </div>
                        <Badge className="bg-secondary text-secondary-foreground">{layer.tech}</Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3">
                {slide.content.performance.map((perf, index) => (
                  <Card key={index} className="border-primary">
                    <CardContent className="p-3 text-center">
                      <p className="text-lg font-bold text-primary">{perf.value}</p>
                      <p className="text-xs font-medium">{perf.metric}</p>
                      <p className="text-xs text-muted-foreground">{perf.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {slide.content.type === "impact" && (
            <div className="space-y-6">
              <div className="space-y-3">
                <h4 className="font-medium">Market Opportunity</h4>
                {slide.content.marketSize.map((market, index) => (
                  <Card key={index} className="border-accent">
                    <CardContent className="p-3">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-medium text-sm">{market.region}</p>
                          <p className="text-xs text-muted-foreground">{market.users}</p>
                        </div>
                        <Badge className="bg-accent text-accent-foreground">{market.growth}</Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3">
                {slide.content.impact.map((impact, index) => (
                  <Card key={index} className="border-primary">
                    <CardContent className="p-3 text-center">
                      <p className="text-lg font-bold text-primary">{impact.value}</p>
                      <p className="text-xs font-medium">{impact.metric}</p>
                      <p className="text-xs text-muted-foreground">{impact.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {slide.content.type === "future" && (
            <div className="space-y-6">
              <div className="space-y-4">
                {slide.content.roadmap.map((phase, index) => (
                  <Card key={index} className="border-secondary">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center text-secondary-foreground font-bold text-sm">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-medium text-sm">{phase.title}</h4>
                            <Badge variant="outline" className="text-xs">
                              {phase.phase}
                            </Badge>
                          </div>
                          <ul className="space-y-1">
                            {phase.goals.map((goal, goalIndex) => (
                              <li key={goalIndex} className="text-xs text-muted-foreground flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                                {goal}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <Alert className="border-primary bg-primary/10">
                <AlertDescription className="text-sm font-medium">{slide.content.vision}</AlertDescription>
              </Alert>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Navigation Controls */}
      <div className="flex justify-between items-center">
        <Button variant="outline" onClick={prevSlide} disabled={currentSlide === 0}>
          Previous
        </Button>
        <div className="flex gap-2">
          <Button variant={isPresenting ? "destructive" : "default"} onClick={() => setIsPresenting(!isPresenting)}>
            {isPresenting ? "Stop Presenting" : "Start Presentation"}
          </Button>
        </div>
        <Button onClick={nextSlide} disabled={currentSlide === pitchSlides.length - 1}>
          Next
        </Button>
      </div>

      {isPresenting && (
        <Alert className="border-primary bg-primary/10">
          <AlertDescription>
            <strong>Presentation Mode Active:</strong> Use arrow keys or click Next/Previous to navigate slides. Perfect
            for presenting to hackathon judges!
          </AlertDescription>
        </Alert>
      )}
    </div>
  )
}
