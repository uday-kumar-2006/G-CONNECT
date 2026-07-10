"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useLanguage } from "@/contexts/language-context"
import { TopBar } from "@/components/top-bar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import {
  Building2,
  MessageSquare,
  AlertTriangle,
  DollarSign,
  Users,
  MapPin,
  Phone,
  Mail,
  ArrowLeft,
} from "lucide-react"
import { motion } from "framer-motion"
import { useRouter } from "next/navigation"

export default function CompanyPage() {
  const { t } = useLanguage()
  const router = useRouter()
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [loginForm, setLoginForm] = useState({ companyId: "", password: "" })

  useEffect(() => {
    const companyLoginState = localStorage.getItem("companyLoggedIn")
    if (companyLoginState === "true") {
      setIsLoggedIn(true)
    }
  }, [])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (loginForm.companyId && loginForm.password) {
      localStorage.setItem("companyLoggedIn", "true")
      setIsLoggedIn(true)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("companyLoggedIn")
    setIsLoggedIn(false)
  }

  const handleBackToDashboard = () => {
    router.push("/dashboard")
  }

  const mockChats = [
    { id: 1, user: "Admin", message: "New waste segregation guidelines updated", time: "10:30 AM", unread: true },
    { id: 2, user: "Supervisor", message: "Monthly compliance report ready", time: "9:15 AM", unread: false },
    { id: 3, user: "Worker", message: "Equipment maintenance scheduled", time: "Yesterday", unread: false },
  ]

  const mockWarnings = [
    {
      id: 1,
      type: "Waste Segregation",
      message: "Improper plastic waste segregation in Block A - mixed with organic waste",
      severity: "High",
      date: "2024-01-15",
    },
    {
      id: 2,
      type: "Waste Segregation",
      message: "Hazardous waste not properly separated from recyclables",
      severity: "Medium",
      date: "2024-01-14",
    },
    {
      id: 3,
      type: "Waste Segregation",
      message: "E-waste mixed with general waste in collection area",
      severity: "High",
      date: "2024-01-13",
    },
  ]

  const mockPenalties = [
    { id: 1, type: "Waste Segregation Violation", amount: 5000, date: "2024-01-15", status: "Pending" },
    { id: 2, type: "Improper Waste Disposal", amount: 2500, date: "2024-01-10", status: "Paid" },
    { id: 3, type: "Waste Segregation Non-Compliance", amount: 1500, date: "2024-01-08", status: "Disputed" },
  ]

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
            <Button variant="ghost" onClick={handleBackToDashboard} className="mb-4 gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Button>

            <Card className="shadow-lg">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Building2 className="h-8 w-8 text-primary-foreground" />
                </div>
                <CardTitle className="text-2xl">Company Login</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <Label htmlFor="companyId">Company ID</Label>
                    <Input
                      id="companyId"
                      value={loginForm.companyId}
                      onChange={(e) => setLoginForm((prev) => ({ ...prev, companyId: e.target.value }))}
                      placeholder="Enter company ID"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="password">Password</Label>
                    <Input
                      id="password"
                      type="password"
                      value={loginForm.password}
                      onChange={(e) => setLoginForm((prev) => ({ ...prev, password: e.target.value }))}
                      placeholder="Enter password"
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full">
                    Login to Company Dashboard
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <TopBar />
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={handleBackToDashboard} className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Dashboard
              </Button>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Company Dashboard
              </h1>
            </div>
            <Button variant="outline" onClick={handleLogout}>
              Logout
            </Button>
          </div>

          {/* Company Details Card */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5" />
                Company Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">GreenTech Waste Solutions</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>123 Industrial Area, Hyderabad</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span>+91 9876543210</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span>contact@greentech.com</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span>150 Employees</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">Licensed</Badge>
                    <Badge variant="outline">ISO Certified</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="chats" className="space-y-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="chats" className="gap-2">
                <MessageSquare className="h-4 w-4" />
                Chats
              </TabsTrigger>
              <TabsTrigger value="warnings" className="gap-2">
                <AlertTriangle className="h-4 w-4" />
                Warnings
              </TabsTrigger>
              <TabsTrigger value="penalties" className="gap-2">
                <DollarSign className="h-4 w-4" />
                Penalty Amounts
              </TabsTrigger>
            </TabsList>

            <TabsContent value="chats" className="space-y-4">
              {mockChats.map((chat) => (
                <motion.div
                  key={chat.id}
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
                            <span className="text-sm font-medium text-primary-foreground">{chat.user[0]}</span>
                          </div>
                          <div>
                            <p className="font-medium">{chat.user}</p>
                            <p className="text-sm text-muted-foreground">{chat.message}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-muted-foreground">{chat.time}</p>
                          {chat.unread && (
                            <Badge variant="destructive" className="mt-1">
                              New
                            </Badge>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </TabsContent>

            <TabsContent value="warnings" className="space-y-4">
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-primary">Waste Segregation Warnings</h3>
                <p className="text-sm text-muted-foreground">
                  Violations related to improper waste segregation practices
                </p>
              </div>
              {mockWarnings.map((warning) => (
                <motion.div
                  key={warning.id}
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <Card className="border-l-4 border-l-destructive">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <AlertTriangle className="h-4 w-4 text-destructive" />
                            <span className="font-medium">{warning.type}</span>
                            <Badge variant={warning.severity === "High" ? "destructive" : "secondary"}>
                              {warning.severity}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{warning.message}</p>
                        </div>
                        <p className="text-xs text-muted-foreground">{warning.date}</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </TabsContent>

            <TabsContent value="penalties" className="space-y-4">
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-primary">Waste Segregation Penalties</h3>
                <p className="text-sm text-muted-foreground">Financial penalties for waste segregation violations</p>
              </div>
              {mockPenalties.map((penalty) => (
                <motion.div
                  key={penalty.id}
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <DollarSign className="h-4 w-4 text-primary" />
                            <span className="font-medium">{penalty.type}</span>
                          </div>
                          <p className="text-2xl font-bold text-primary">₹{penalty.amount.toLocaleString()}</p>
                        </div>
                        <div className="text-right space-y-1">
                          <Badge
                            variant={
                              penalty.status === "Paid"
                                ? "default"
                                : penalty.status === "Pending"
                                  ? "destructive"
                                  : "secondary"
                            }
                          >
                            {penalty.status}
                          </Badge>
                          <p className="text-xs text-muted-foreground">{penalty.date}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  )
}
