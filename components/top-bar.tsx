"use client"

import type React from "react"

import { useState } from "react"
import { useLanguage } from "@/contexts/language-context"
import { LanguageSelector } from "@/components/language-selector"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Menu, Info, MessageSquare, Headphones, User, GraduationCap, LogOut, Play, Building2, Home } from "lucide-react"
import { motion } from "framer-motion"
import { useRouter } from "next/navigation"

interface TopBarProps {
  showDashboardFeatures?: boolean
}

export function TopBar({ showDashboardFeatures = false }: TopBarProps) {
  const { t } = useLanguage()
  const router = useRouter()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [complaints, setComplaints] = useState<
    Array<{ id: number; description: string; image?: string; timestamp: Date }>
  >([])
  const [complaintForm, setComplaintForm] = useState({ description: "", image: null as File | null })
  const [accountForm, setAccountForm] = useState({ name: "", aadhaar: "", phone: "", details: "" })

  const handleComplaintSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (complaintForm.description) {
      const newComplaint = {
        id: Date.now(),
        description: complaintForm.description,
        image: complaintForm.image ? URL.createObjectURL(complaintForm.image) : undefined,
        timestamp: new Date(),
      }
      setComplaints((prev) => [newComplaint, ...prev])
      setComplaintForm({ description: "", image: null })
    }
  }

  const handleLogout = () => {
    router.push("/auth")
    setIsMenuOpen(false)
  }

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full bg-card/80 backdrop-blur-sm border-b border-border sticky top-0 z-50"
    >
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <motion.div
          className="flex items-center gap-2"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
        >
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Your%20paragraph%20text.jpg-AftTT6XV1Dw5CCMsaIMok8lii5Yb4k.jpeg"
            alt="Gconnect Logo"
            className="w-8 h-8 object-contain"
          />
          <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            {t("appName")}
          </h1>
        </motion.div>

        <div className="flex items-center gap-3">
          {showDashboardFeatures && (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={() => router.push("/colony")}
                className="gap-2 hover:bg-primary/10"
              >
                <Building2 className="h-4 w-4" />
                {t("colony")}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => router.push("/apartment")}
                className="gap-2 hover:bg-secondary/10"
              >
                <Home className="h-4 w-4" />
                {t("apartment")}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => router.push("/company")}
                className="gap-2 hover:bg-accent/10"
              >
                <Building2 className="h-4 w-4" />
                {t("company")}
              </Button>
            </>
          )}

          <LanguageSelector />

          {showDashboardFeatures && (
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="hover:bg-primary/10">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent className="w-80 bg-gradient-to-br from-card to-card/80">
                <SheetHeader>
                  <SheetTitle className="text-primary">{t("menu")}</SheetTitle>
                </SheetHeader>

                <div className="mt-6 space-y-3">
                  {/* About */}
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="ghost" className="w-full justify-start gap-3 hover:bg-primary/10">
                        <Info className="h-4 w-4" />
                        {t("about")}
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>
                          {t("about")} {t("appName")}
                        </DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <img src="/eco-friendly-community-app.jpg" alt={t("appName")} className="w-full rounded-lg" />
                        <p className="text-muted-foreground">
                          {t("appName")} is a community-driven platform that connects neighbors to create cleaner,
                          greener neighborhoods. Together, we can make a difference in waste management and
                          environmental sustainability.
                        </p>
                      </div>
                    </DialogContent>
                  </Dialog>

                  {/* Complaints */}
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="ghost" className="w-full justify-start gap-3 hover:bg-primary/10">
                        <MessageSquare className="h-4 w-4" />
                        {t("complaints")}
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>
                          {t("submit")} {t("complaints")}
                        </DialogTitle>
                      </DialogHeader>
                      <form onSubmit={handleComplaintSubmit} className="space-y-4">
                        <div>
                          <Label htmlFor="complaint-image">{t("uploadPhoto")}</Label>
                          <Input
                            id="complaint-image"
                            type="file"
                            accept="image/*,video/*"
                            onChange={(e) =>
                              setComplaintForm((prev) => ({ ...prev, image: e.target.files?.[0] || null }))
                            }
                          />
                        </div>
                        <div>
                          <Label htmlFor="complaint-desc">{t("description")}</Label>
                          <Textarea
                            id="complaint-desc"
                            value={complaintForm.description}
                            onChange={(e) => setComplaintForm((prev) => ({ ...prev, description: e.target.value }))}
                            placeholder={`${t("description")}...`}
                            required
                          />
                        </div>
                        <Button type="submit" className="w-full">
                          {t("submit")} {t("complaints")}
                        </Button>
                      </form>

                      <div className="mt-6 space-y-3">
                        <h3 className="font-semibold">Recent {t("complaints")}</h3>
                        {complaints.map((complaint) => (
                          <Card key={complaint.id}>
                            <CardContent className="p-4">
                              {complaint.image && (
                                <img
                                  src={complaint.image || "/placeholder.svg"}
                                  alt="Complaint"
                                  className="w-full h-32 object-cover rounded mb-2"
                                />
                              )}
                              <p className="text-sm">{complaint.description}</p>
                              <p className="text-xs text-muted-foreground mt-2">
                                {complaint.timestamp.toLocaleString()}
                              </p>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </DialogContent>
                  </Dialog>

                  {/* Customer Support */}
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="ghost" className="w-full justify-start gap-3 hover:bg-primary/10">
                        <Headphones className="h-4 w-4" />
                        {t("customerSupport")}
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>{t("customerSupport")}</DialogTitle>
                      </DialogHeader>
                      <div className="text-center py-8">
                        <Headphones className="h-16 w-16 mx-auto mb-4 text-primary" />
                        <p className="text-muted-foreground">Support feature coming soon!</p>
                      </div>
                    </DialogContent>
                  </Dialog>

                  {/* Account */}
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="ghost" className="w-full justify-start gap-3 hover:bg-primary/10">
                        <User className="h-4 w-4" />
                        {t("account")}
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>{t("account")} Details</DialogTitle>
                      </DialogHeader>
                      <form className="space-y-4">
                        <div>
                          <Label htmlFor="name">{t("name")}</Label>
                          <Input
                            id="name"
                            value={accountForm.name}
                            onChange={(e) => setAccountForm((prev) => ({ ...prev, name: e.target.value }))}
                            placeholder={`Enter your ${t("name")}`}
                          />
                        </div>
                        <div>
                          <Label htmlFor="aadhaar">{t("aadhaar")}</Label>
                          <Input
                            id="aadhaar"
                            value={accountForm.aadhaar}
                            onChange={(e) => setAccountForm((prev) => ({ ...prev, aadhaar: e.target.value }))}
                            placeholder={`Enter ${t("aadhaar")}`}
                          />
                        </div>
                        <div>
                          <Label htmlFor="phone">{t("phone")}</Label>
                          <Input
                            id="phone"
                            value={accountForm.phone}
                            onChange={(e) => setAccountForm((prev) => ({ ...prev, phone: e.target.value }))}
                            placeholder={`Enter ${t("phone")}`}
                          />
                        </div>
                        <div>
                          <Label htmlFor="details">Additional Details</Label>
                          <Textarea
                            id="details"
                            value={accountForm.details}
                            onChange={(e) => setAccountForm((prev) => ({ ...prev, details: e.target.value }))}
                            placeholder="Any additional information..."
                          />
                        </div>
                        <Button type="submit" className="w-full">
                          Update {t("account")}
                        </Button>
                      </form>
                    </DialogContent>
                  </Dialog>

                  {/* Tutorial */}
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="ghost" className="w-full justify-start gap-3 hover:bg-primary/10">
                        <Play className="h-4 w-4" />
                        {t("tutorial")}
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>{t("tutorial")} Videos</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        {[
                          `Getting Started with ${t("appName")}`,
                          "How to Report Issues",
                          "Community Features Guide",
                          "Waste Classification Tips",
                        ].map((title, index) => (
                          <Card key={index}>
                            <CardContent className="p-4">
                              <div className="flex items-center gap-3">
                                <div className="w-16 h-12 bg-gradient-to-br from-primary to-secondary rounded flex items-center justify-center">
                                  <Play className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                  <h4 className="font-medium">{title}</h4>
                                  <p className="text-sm text-muted-foreground">Duration: 2-3 minutes</p>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </DialogContent>
                  </Dialog>

                  {/* Certification */}
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="ghost" className="w-full justify-start gap-3 hover:bg-primary/10">
                        <GraduationCap className="h-4 w-4" />
                        {t("certification")}
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>
                          {t("student")} {t("certification")}s
                        </DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        {[
                          { name: "Eco Warrior Certificate", date: "2024-01-15", status: "Completed" },
                          { name: "Waste Management Expert", date: "2024-02-20", status: "In Progress" },
                          { name: "Community Leader Badge", date: "2024-03-10", status: "Available" },
                        ].map((cert, index) => (
                          <Card key={index}>
                            <CardContent className="p-4">
                              <div className="flex items-center justify-between">
                                <div>
                                  <h4 className="font-medium">{cert.name}</h4>
                                  <p className="text-sm text-muted-foreground">{cert.date}</p>
                                </div>
                                <Badge
                                  variant={
                                    cert.status === "Completed"
                                      ? "default"
                                      : cert.status === "In Progress"
                                        ? "secondary"
                                        : "outline"
                                  }
                                >
                                  {cert.status}
                                </Badge>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </DialogContent>
                  </Dialog>

                  {/* Logout */}
                  <Button
                    variant="ghost"
                    className="w-full justify-start gap-3 hover:bg-destructive/10 text-destructive"
                    onClick={handleLogout}
                  >
                    <LogOut className="h-4 w-4" />
                    {t("logout")}
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          )}
        </div>
      </div>
    </motion.header>
  )
}
