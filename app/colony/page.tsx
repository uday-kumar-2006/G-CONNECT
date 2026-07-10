"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { TopBar } from "@/components/top-bar"
import { useLanguage } from "@/contexts/language-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, AlertTriangle, Megaphone, UserPlus, Building2, ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"

export default function ColonyPage() {
  const { t } = useLanguage()
  const router = useRouter()
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [loginForm, setLoginForm] = useState({ colonyId: "", password: "" })
  const [activeTab, setActiveTab] = useState("chats")

  useEffect(() => {
    const hasLoggedIn = localStorage.getItem("colonyLoggedIn")
    if (hasLoggedIn === "true") {
      setIsLoggedIn(true)
    }
  }, [])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (loginForm.colonyId && loginForm.password) {
      localStorage.setItem("colonyLoggedIn", "true")
      setIsLoggedIn(true)
    }
  }

  const handleBackToDashboard = () => {
    router.push("/dashboard")
  }

  const mockUpdates = [
    {
      id: 1,
      title: "Water Supply Maintenance",
      description: "Water supply will be interrupted tomorrow from 10 AM to 2 PM for maintenance work.",
      type: "update",
      timestamp: "2 hours ago",
      colony: "Green Valley Colony",
    },
    {
      id: 2,
      title: "Waste Collection Delayed",
      description: "Due to heavy rain, waste collection is delayed by 2 hours today.",
      type: "complaint",
      timestamp: "4 hours ago",
      colony: "Sunrise Colony",
    },
  ]

  const mockWarnings = [
    {
      id: 1,
      title: "Improper Waste Segregation",
      description: "Multiple instances of improper waste segregation reported in Block A.",
      severity: "medium",
      timestamp: "1 hour ago",
      colony: "Green Valley Colony",
    },
    {
      id: 2,
      title: "Water Wastage Alert",
      description: "Excessive water usage detected in common areas. Please conserve water.",
      severity: "high",
      timestamp: "3 hours ago",
      colony: "Sunrise Colony",
    },
  ]

  const mockMembers = [
    { id: 1, name: "John Doe", apartment: "A-101", role: "Admin", joinDate: "2024-01-15" },
    { id: 2, name: "Jane Smith", apartment: "B-205", role: "Member", joinDate: "2024-01-20" },
    { id: 3, name: "Mike Johnson", apartment: "C-301", role: "Member", joinDate: "2024-02-01" },
  ]

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-destructive text-destructive-foreground"
      case "medium":
        return "bg-orange-500 text-white"
      case "low":
        return "bg-yellow-500 text-white"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
        <TopBar />
        <div className="container mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-md mx-auto"
          >
            <Card className="shadow-lg">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Building2 className="h-8 w-8 text-primary-foreground" />
                </div>
                <CardTitle className="text-2xl">{t("colonyLogin")}</CardTitle>
                <p className="text-sm text-muted-foreground">{t("oneTimeLogin")}</p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <Label htmlFor="colonyId">Colony ID</Label>
                    <Input
                      id="colonyId"
                      value={loginForm.colonyId}
                      onChange={(e) => setLoginForm((prev) => ({ ...prev, colonyId: e.target.value }))}
                      placeholder="Enter colony ID"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="password">{t("password")}</Label>
                    <Input
                      id="password"
                      type="password"
                      value={loginForm.password}
                      onChange={(e) => setLoginForm((prev) => ({ ...prev, password: e.target.value }))}
                      placeholder={`Enter ${t("password")}`}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full">
                    {t("login")} to {t("colony")} Dashboard
                  </Button>
                </form>
                <Button variant="outline" onClick={handleBackToDashboard} className="w-full mt-3 gap-2 bg-transparent">
                  <ArrowLeft className="h-4 w-4" />
                  {t("back")} to Dashboard
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-card to-background">
      <TopBar />

      <main className="container mx-auto px-4 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              {t("colony")} Dashboard
            </h1>
            <div className="flex gap-2">
              <Button variant="outline" onClick={handleBackToDashboard} className="gap-2 bg-transparent">
                <ArrowLeft className="h-4 w-4" />
                {t("back")} to Dashboard
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  localStorage.removeItem("colonyLoggedIn")
                  setIsLoggedIn(false)
                }}
              >
                {t("logout")}
              </Button>
            </div>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="chats" className="gap-2">
                <MessageCircle className="h-4 w-4" />
                {t("chats")}
              </TabsTrigger>
              <TabsTrigger value="updates" className="gap-2">
                <Megaphone className="h-4 w-4" />
                {t("updates")}/{t("complaints")}
              </TabsTrigger>
              <TabsTrigger value="warnings" className="gap-2">
                <AlertTriangle className="h-4 w-4" />
                {t("warnings")}
              </TabsTrigger>
              <TabsTrigger value="members" className="gap-2">
                <UserPlus className="h-4 w-4" />
                {t("addMembers")}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="chats" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Community {t("chats")}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8 text-muted-foreground">
                    <MessageCircle className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>{t("chats")} feature coming soon!</p>
                    <p className="text-sm">Connect with your {t("colony")} members</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="updates" className="mt-6">
              <div className="space-y-4">
                {mockUpdates.map((update) => (
                  <motion.div
                    key={update.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * update.id }}
                  >
                    <Card className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="font-semibold">{update.title}</h3>
                              <Badge variant={update.type === "complaint" ? "destructive" : "secondary"}>
                                {update.type}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">{update.description}</p>
                            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                              <span>{update.timestamp}</span>
                              <span>• {update.colony}</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="warnings" className="mt-6">
              <div className="space-y-4">
                {mockWarnings.map((warning) => (
                  <motion.div
                    key={warning.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * warning.id }}
                  >
                    <Card className="hover:shadow-md transition-shadow border-l-4 border-l-orange-500">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <AlertTriangle className="h-4 w-4 text-orange-500" />
                              <h3 className="font-semibold">{warning.title}</h3>
                              <Badge className={getSeverityColor(warning.severity)}>{warning.severity}</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">{warning.description}</p>
                            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                              <span>{warning.timestamp}</span>
                              <span>• {warning.colony}</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="members" className="mt-6">
              <div className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>{t("addNewMember")}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="memberName">{t("memberName")}</Label>
                          <Input id="memberName" placeholder="Enter member name" />
                        </div>
                        <div>
                          <Label htmlFor="apartment">{t("apartmentNumber")}</Label>
                          <Input id="apartment" placeholder="e.g., A-101" />
                        </div>
                      </div>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="phone">{t("phoneNumber")}</Label>
                          <Input id="phone" placeholder="Enter phone number" />
                        </div>
                        <div>
                          <Label htmlFor="email">{t("email")}</Label>
                          <Input id="email" type="email" placeholder="Enter email" />
                        </div>
                      </div>
                      <Button type="submit" className="w-full">
                        {t("addMember")}
                      </Button>
                    </form>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>{t("currentMembers")}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {mockMembers.map((member) => (
                        <div key={member.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">{member.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {member.apartment} • {t("joined")} {member.joinDate}
                            </p>
                          </div>
                          <Badge variant={member.role === "Admin" ? "default" : "secondary"}>{member.role}</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </main>
    </div>
  )
}
