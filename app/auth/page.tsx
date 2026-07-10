"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { TopBar } from "@/components/top-bar"
import { useLanguage } from "@/contexts/language-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { GraduationCap, Users, HardHat, ArrowLeft } from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"

type UserRole = "student" | "citizen" | "worker"
type AuthMode = "login" | "signup"

const roleIcons = {
  student: GraduationCap,
  citizen: Users,
  worker: HardHat,
}

const roleGradients = {
  student: "from-primary to-primary/80",
  citizen: "from-secondary to-secondary/80",
  worker: "from-chart-1 to-chart-2",
}

export default function AuthPage() {
  const { t } = useLanguage()
  const router = useRouter()
  const searchParams = useSearchParams()

  const [role, setRole] = useState<UserRole | null>(null)
  const [mode, setMode] = useState<AuthMode>("signup")
  const [formData, setFormData] = useState<Record<string, string>>({})

  useEffect(() => {
    const roleParam = searchParams.get("role") as UserRole
    const modeParam = searchParams.get("mode") as AuthMode

    if (roleParam && ["student", "citizen", "worker"].includes(roleParam)) {
      setRole(roleParam)
    }
    if (modeParam && ["login", "signup"].includes(modeParam)) {
      setMode(modeParam)
    }
  }, [searchParams])

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically handle authentication
    console.log("Auth data:", { role, mode, formData })

    if (role) {
      localStorage.setItem("userRole", role)
    }

    // Redirect to dashboard
    router.push("/dashboard")
  }

  const goBack = () => {
    router.push("/role-selection")
  }

  if (!role) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-card to-background">
        <TopBar />
        <main className="container mx-auto px-4 py-8 flex flex-col items-center justify-center min-h-[calc(100vh-80px)]">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
            <p className="text-muted-foreground mb-4">Please select a role first</p>
            <Button onClick={() => router.push("/role-selection")}>Go to Role Selection</Button>
          </motion.div>
        </main>
      </div>
    )
  }

  const RoleIcon = roleIcons[role]

  const renderSignupFields = () => {
    switch (role) {
      case "student":
        return (
          <>
            <div className="space-y-2">
              <Label htmlFor="aadhaar">{t("aadhaar")}</Label>
              <Input
                id="aadhaar"
                type="text"
                value={formData.aadhaar || ""}
                onChange={(e) => handleInputChange("aadhaar", e.target.value)}
                placeholder="Enter your Aadhaar number"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="collegeName">{t("collegeName")}</Label>
              <Input
                id="collegeName"
                type="text"
                value={formData.collegeName || ""}
                onChange={(e) => handleInputChange("collegeName", e.target.value)}
                placeholder="Enter your college name"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="course">{t("course")}</Label>
                <Input
                  id="course"
                  type="text"
                  value={formData.course || ""}
                  onChange={(e) => handleInputChange("course", e.target.value)}
                  placeholder="Course"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="branch">{t("branch")}</Label>
                <Input
                  id="branch"
                  type="text"
                  value={formData.branch || ""}
                  onChange={(e) => handleInputChange("branch", e.target.value)}
                  placeholder="Branch"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">{t("email")}</Label>
              <Input
                id="email"
                type="email"
                value={formData.email || ""}
                onChange={(e) => handleInputChange("email", e.target.value)}
                placeholder="Enter your email"
                required
              />
            </div>
          </>
        )

      case "citizen":
        return (
          <>
            <div className="space-y-2">
              <Label htmlFor="aadhaar">{t("aadhaar")}</Label>
              <Input
                id="aadhaar"
                type="text"
                value={formData.aadhaar || ""}
                onChange={(e) => handleInputChange("aadhaar", e.target.value)}
                placeholder="Enter your Aadhaar number"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">{t("address")}</Label>
              <Input
                id="address"
                type="text"
                value={formData.address || ""}
                onChange={(e) => handleInputChange("address", e.target.value)}
                placeholder="Enter your address"
                required
              />
            </div>
          </>
        )

      case "worker":
        return (
          <>
            <div className="space-y-2">
              <Label htmlFor="workId">{t("workId")}</Label>
              <Input
                id="workId"
                type="text"
                value={formData.workId || ""}
                onChange={(e) => handleInputChange("workId", e.target.value)}
                placeholder="Enter your work ID"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">{t("address")}</Label>
              <Input
                id="address"
                type="text"
                value={formData.address || ""}
                onChange={(e) => handleInputChange("address", e.target.value)}
                placeholder="Enter your address"
                required
              />
            </div>
          </>
        )
    }
  }

  const renderLoginFields = () => {
    switch (role) {
      case "student":
        return (
          <div className="space-y-2">
            <Label htmlFor="emailOrPhone">Email or Phone</Label>
            <Input
              id="emailOrPhone"
              type="text"
              value={formData.emailOrPhone || ""}
              onChange={(e) => handleInputChange("emailOrPhone", e.target.value)}
              placeholder="Enter email or phone number"
              required
            />
          </div>
        )

      case "citizen":
      case "worker":
        return (
          <div className="space-y-2">
            <Label htmlFor="phone">{t("phone")}</Label>
            <Input
              id="phone"
              type="tel"
              value={formData.phone || ""}
              onChange={(e) => handleInputChange("phone", e.target.value)}
              placeholder="Enter your phone number"
              required
            />
          </div>
        )
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-card to-background">
      <TopBar />

      <main className="container mx-auto px-4 py-8 flex flex-col items-center justify-center min-h-[calc(100vh-80px)]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md mx-auto"
        >
          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-6"
          >
            <Button variant="ghost" onClick={goBack} className="gap-2 text-muted-foreground hover:text-foreground">
              <ArrowLeft className="h-4 w-4" />
              Back to Role Selection
            </Button>
          </motion.div>

          <Card className="border-0 shadow-2xl bg-gradient-to-br from-card to-background">
            <CardHeader className="text-center pb-4">
              <motion.div
                className={`w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br ${roleGradients[role]} flex items-center justify-center`}
                whileHover={{ scale: 1.05, rotate: 5 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <RoleIcon className="h-8 w-8 text-white" />
              </motion.div>

              <CardTitle className="text-2xl font-bold">
                {mode === "signup" ? t("signup") : t("login")} as {t(role)}
              </CardTitle>

              <div className="flex gap-2 mt-4">
                <Button
                  variant={mode === "signup" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setMode("signup")}
                  className="flex-1"
                >
                  {t("signup")}
                </Button>
                <Button
                  variant={mode === "login" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setMode("login")}
                  className="flex-1"
                >
                  {t("login")}
                </Button>
              </div>
            </CardHeader>

            <CardContent>
              <AnimatePresence mode="wait">
                <motion.form
                  key={mode}
                  initial={{ opacity: 0, x: mode === "signup" ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: mode === "signup" ? -20 : 20 }}
                  transition={{ duration: 0.3 }}
                  onSubmit={handleSubmit}
                  className="space-y-4"
                >
                  {mode === "signup" ? renderSignupFields() : renderLoginFields()}

                  {/* Common phone field for signup */}
                  {mode === "signup" && (
                    <div className="space-y-2">
                      <Label htmlFor="phone">{t("phone")}</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone || ""}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                        placeholder="Enter your phone number"
                        required
                      />
                    </div>
                  )}

                  {/* Password fields */}
                  <div className="space-y-2">
                    <Label htmlFor="password">{t("password")}</Label>
                    <Input
                      id="password"
                      type="password"
                      value={formData.password || ""}
                      onChange={(e) => handleInputChange("password", e.target.value)}
                      placeholder="Enter your password"
                      required
                    />
                  </div>

                  {mode === "signup" && (
                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword">{t("confirmPassword")}</Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        value={formData.confirmPassword || ""}
                        onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                        placeholder="Confirm your password"
                        required
                      />
                    </div>
                  )}

                  <motion.div className="pt-4" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-primary-foreground font-semibold py-3 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                      size="lg"
                    >
                      {mode === "signup" ? t("signup") : t("login")}
                    </Button>
                  </motion.div>
                </motion.form>
              </AnimatePresence>
            </CardContent>
          </Card>
        </motion.div>
      </main>
    </div>
  )
}
