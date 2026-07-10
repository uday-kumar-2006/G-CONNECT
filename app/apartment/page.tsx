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
import { MessageCircle, AlertTriangle, UserPlus, Home, DollarSign, ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"

export default function ApartmentPage() {
  const { t } = useLanguage()
  const router = useRouter()
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [loginForm, setLoginForm] = useState({ apartmentId: "", password: "" })
  const [activeTab, setActiveTab] = useState("chats")

  useEffect(() => {
    const apartmentLoginState = localStorage.getItem("apartmentLoggedIn")
    if (apartmentLoginState === "true") {
      setIsLoggedIn(true)
    }
  }, [])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (loginForm.apartmentId && loginForm.password) {
      localStorage.setItem("apartmentLoggedIn", "true")
      setIsLoggedIn(true)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("apartmentLoggedIn")
    setIsLoggedIn(false)
  }

  const handleBackToDashboard = () => {
    router.push("/dashboard")
  }

  const mockApartmentWarnings = [
    {
      id: 1,
      title: "Waste Segregation Violation",
      description: "Wet and dry waste mixed in common disposal area. Please segregate properly.",
      severity: "high",
      timestamp: "30 minutes ago",
    },
    {
      id: 2,
      title: "Improper Waste Disposal",
      description: "Plastic bottles found in organic waste bin. Please use correct bins.",
      severity: "medium",
      timestamp: "2 hours ago",
    },
  ]

  const mockMembers = [
    { id: 1, name: "Alice Johnson", room: "101", role: "Owner", joinDate: "2024-01-15" },
    { id: 2, name: "Bob Smith", room: "102", role: "Tenant", joinDate: "2024-01-20" },
    { id: 3, name: "Carol Davis", room: "103", role: "Owner", joinDate: "2024-02-01" },
  ]

  const mockPenalties = [
    { id: 1, type: "Waste Segregation Violation", amount: 1500, date: "2024-01-15", status: "Pending" },
    { id: 2, type: "Improper Waste Disposal", amount: 1000, date: "2024-01-10", status: "Paid" },
    { id: 3, type: "Waste Segregation Non-Compliance", amount: 2500, date: "2024-01-08", status: "Disputed" },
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
            <Button variant="ghost" onClick={handleBackToDashboard} className="mb-4 gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Button>

            <Card className="shadow-lg">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-secondary to-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Home className="h-8 w-8 text-primary-foreground" />
                </div>
                <CardTitle className="text-2xl">Apartment Login</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <Label htmlFor="apartmentId">Apartment ID</Label>
                    <Input
                      id="apartmentId"
                      value={loginForm.apartmentId}
                      onChange={(e) => setLoginForm((prev) => ({ ...prev, apartmentId: e.target.value }))}
                      placeholder="Enter apartment ID"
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
                    Login to Apartment Dashboard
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
    <div className="min-h-screen bg-gradient-to-br from-background via-card to-background">
      <TopBar />

      <main className="container mx-auto px-4 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={handleBackToDashboard} className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Dashboard
              </Button>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
                Apartment Dashboard
              </h1>
            </div>
            <Button variant="outline" onClick={handleLogout}>
              Logout
            </Button>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="chats" className="gap-2">
                <MessageCircle className="h-4 w-4" />
                Chats
              </TabsTrigger>
              <TabsTrigger value="warnings" className="gap-2">
                <AlertTriangle className="h-4 w-4" />
                Warnings
              </TabsTrigger>
              <TabsTrigger value="members" className="gap-2">
                <UserPlus className="h-4 w-4" />
                Add Members
              </TabsTrigger>
              <TabsTrigger value="penalties" className="gap-2">
                <DollarSign className="h-4 w-4" />
                Penalty Amounts
              </TabsTrigger>
            </TabsList>

            <TabsContent value="chats" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Apartment Chat</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8 text-muted-foreground">
                    <MessageCircle className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>Chat feature coming soon!</p>
                    <p className="text-sm">Connect with your apartment members</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="warnings" className="mt-6">
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-primary">Waste Segregation Warnings</h3>
                <p className="text-sm text-muted-foreground">Alerts for improper waste segregation in your apartment</p>
              </div>
              <div className="space-y-4">
                {mockApartmentWarnings.map((warning) => (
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
                            <div className="text-xs text-muted-foreground">{warning.timestamp}</div>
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
                    <CardTitle>Add New Member</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="memberName">Member Name</Label>
                          <Input id="memberName" placeholder="Enter member name" />
                        </div>
                        <div>
                          <Label htmlFor="room">Room Number</Label>
                          <Input id="room" placeholder="e.g., 101" />
                        </div>
                      </div>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="phone">Phone Number</Label>
                          <Input id="phone" placeholder="Enter phone number" />
                        </div>
                        <div>
                          <Label htmlFor="email">Email</Label>
                          <Input id="email" type="email" placeholder="Enter email" />
                        </div>
                      </div>
                      <Button type="submit" className="w-full">
                        Add Member
                      </Button>
                    </form>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Current Members</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {mockMembers.map((member) => (
                        <div key={member.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">{member.name}</p>
                            <p className="text-sm text-muted-foreground">
                              Room {member.room} • Joined {member.joinDate}
                            </p>
                          </div>
                          <Badge variant={member.role === "Owner" ? "default" : "secondary"}>{member.role}</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="penalties" className="mt-6">
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-primary">Waste Segregation Penalties</h3>
                <p className="text-sm text-muted-foreground">Financial penalties for waste segregation violations</p>
              </div>
              <div className="space-y-4">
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
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </main>
    </div>
  )
}
