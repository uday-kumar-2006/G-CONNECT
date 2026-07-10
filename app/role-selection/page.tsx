"use client"

import { motion } from "framer-motion"
import { TopBar } from "@/components/top-bar"
import { useLanguage } from "@/contexts/language-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { GraduationCap, Users, HardHat } from "lucide-react"
import { useRouter } from "next/navigation"

const roles = [
  {
    id: "student",
    titleKey: "student",
    icon: GraduationCap,
    gradient: "from-primary to-primary/80",
    description: "Access educational resources and community engagement tools",
  },
  {
    id: "citizen",
    titleKey: "citizen",
    icon: Users,
    gradient: "from-secondary to-secondary/80",
    description: "Manage waste, connect with neighbors, and improve your community",
  },
  {
    id: "worker",
    titleKey: "worker",
    icon: HardHat,
    gradient: "from-chart-1 to-chart-2",
    description: "Track waste collection and report community issues",
  },
]

export default function RoleSelectionPage() {
  const { t } = useLanguage()
  const router = useRouter()

  const handleRoleSelect = (roleId: string) => {
    router.push(`/auth?role=${roleId}`)
  }

  const handleLogin = () => {
    router.push("/auth?mode=login")
  }

  const handleSignup = () => {
    router.push("/auth?mode=signup")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-card to-background">
      <TopBar />

      <main className="container mx-auto px-4 py-8 flex flex-col items-center justify-center min-h-[calc(100vh-80px)]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-2xl mx-auto text-center"
        >
          <motion.h1
            className="text-3xl font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {t("selectRole")}
          </motion.h1>

          <motion.p
            className="text-muted-foreground mb-8 text-pretty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Choose your role to get started with GreenWave
          </motion.p>

          {/* Role Selection Cards */}
          <div className="grid gap-4 mb-8">
            {roles.map((role, index) => (
              <motion.div
                key={role.id}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Card
                  className="cursor-pointer border-2 border-transparent hover:border-primary/20 transition-all duration-300 shadow-lg hover:shadow-xl"
                  onClick={() => handleRoleSelect(role.id)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-16 h-16 rounded-xl bg-gradient-to-br ${role.gradient} flex items-center justify-center flex-shrink-0`}
                      >
                        <role.icon className="h-8 w-8 text-white" />
                      </div>

                      <div className="flex-1 text-left">
                        <h3 className="text-xl font-semibold mb-1">{t(role.titleKey)}</h3>
                        <p className="text-sm text-muted-foreground text-pretty">{role.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Login/Signup Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <Button
              onClick={handleLogin}
              variant="outline"
              size="lg"
              className="min-w-32 border-primary/20 hover:border-primary hover:bg-primary/5 bg-transparent"
            >
              {t("login")}
            </Button>

            <Button
              onClick={handleSignup}
              size="lg"
              className="min-w-32 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300"
            >
              {t("signup")}
            </Button>
          </motion.div>
        </motion.div>
      </main>
    </div>
  )
}
