"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { TopBar } from "@/components/top-bar"
import { useLanguage } from "@/contexts/language-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronLeft, ChevronRight, Leaf, Recycle } from "lucide-react"
import { useRouter } from "next/navigation"

const slides = [
  {
    id: 1,
    titleKey: "introSlide1Title",
    textKey: "introSlide1Text",
    icon: Leaf,
    gradient: "from-primary to-secondary",
  },
  {
    id: 2,
    titleKey: "introSlide2Title",
    textKey: "introSlide2Text",
    icon: Recycle,
    gradient: "from-secondary to-primary",
  },
]

export default function IntroPage() {
  const { t } = useLanguage()
  const router = useRouter()
  const [currentSlide, setCurrentSlide] = useState(0)

  // Auto-advance slides every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 3000)

    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goToRoleSelection = () => {
    router.push("/role-selection")
  }

  const currentSlideData = slides[currentSlide]
  const IconComponent = currentSlideData.icon

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-card to-background">
      <TopBar />

      <main className="container mx-auto px-4 py-8 flex flex-col items-center justify-center min-h-[calc(100vh-80px)]">
        <div className="w-full max-w-md mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            >
              <Card className="border-0 shadow-2xl bg-gradient-to-br from-card to-background">
                <CardContent className="p-8 text-center">
                  <motion.div
                    className={`w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br ${currentSlideData.gradient} flex items-center justify-center`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    <IconComponent className="h-10 w-10 text-primary-foreground" />
                  </motion.div>

                  <motion.h2
                    className="text-2xl font-bold mb-4 text-balance"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    {t(currentSlideData.titleKey)}
                  </motion.h2>

                  <motion.p
                    className="text-muted-foreground text-pretty leading-relaxed"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    {t(currentSlideData.textKey)}
                  </motion.p>
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-6">
            <Button variant="outline" size="sm" onClick={prevSlide} className="gap-2 bg-transparent">
              <ChevronLeft className="h-4 w-4" />
              {t("previous")}
            </Button>

            {/* Slide Indicators */}
            <div className="flex gap-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentSlide ? "bg-primary w-6" : "bg-muted-foreground/30"
                  }`}
                />
              ))}
            </div>

            <Button variant="outline" size="sm" onClick={nextSlide} className="gap-2 bg-transparent">
              {t("next")}
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          {/* Get Started Button */}
          <motion.div
            className="mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Button
              onClick={goToRoleSelection}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
              size="lg"
            >
              {t("getStarted")}
            </Button>
          </motion.div>
        </div>
      </main>
    </div>
  )
}
