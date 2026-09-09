"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { TopBar } from "@/components/top-bar"
import { useLanguage } from "@/contexts/language-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronLeft, ChevronRight, Leaf, Recycle, Sparkles } from "lucide-react"
import { useRouter } from "next/navigation"

const slides = [
  { id: 1, titleKey: "introSlide1Title", textKey: "introSlide1Text", icon: Leaf, gradient: "from-primary to-emerald-500" },
  { id: 2, titleKey: "introSlide2Title", textKey: "introSlide2Text", icon: Recycle, gradient: "from-secondary to-primary" },
]

export default function IntroPage() {
  const { t } = useLanguage()
  const router = useRouter()
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setCurrentSlide((prev) => (prev + 1) % slides.length), 4500)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length)
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  const current = slides[currentSlide]
  const Icon = current.icon

  return (
    <div className="relative min-h-screen overflow-hidden bg-background soft-grid">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <motion.div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-primary/15 blur-3xl" animate={{ x: [0, 35, 0], y: [0, -25, 0] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />
        <motion.div className="absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-emerald-400/10 blur-3xl" animate={{ x: [0, -30, 0], y: [0, 25, 0] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }} />
      </div>

      <TopBar />

      <main className="relative container mx-auto flex min-h-[calc(100vh-80px)] items-center justify-center px-4 py-10 sm:px-6">
        <div className="w-full max-w-lg">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mb-6 text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              <Sparkles className="h-3.5 w-3.5" /> G-CONNECT
            </div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Connect. Reuse. Grow.</h1>
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div key={current.id} initial={{ opacity: 0, x: 40, rotateY: 8 }} animate={{ opacity: 1, x: 0, rotateY: 0 }} exit={{ opacity: 0, x: -40, rotateY: -8 }} transition={{ duration: 0.45 }} className="perspective-1000">
              <Card className="glass-panel preserve-3d overflow-hidden rounded-3xl border-0">
                <CardContent className="p-7 text-center sm:p-10">
                  <motion.div whileHover={{ scale: 1.08, rotateZ: 3, rotateY: 10 }} className={`float-3d mx-auto mb-7 flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br ${current.gradient} shadow-xl shadow-primary/20`}>
                    <Icon className="h-11 w-11 text-primary-foreground" />
                  </motion.div>
                  <h2 className="mb-4 text-2xl font-bold sm:text-3xl">{t(current.titleKey)}</h2>
                  <p className="mx-auto max-w-md text-sm leading-7 text-muted-foreground sm:text-base">{t(current.textKey)}</p>
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 flex items-center justify-between gap-4">
            <Button variant="outline" size="sm" onClick={prevSlide} className="gap-2 rounded-xl bg-background/60 backdrop-blur">
              <ChevronLeft className="h-4 w-4" /> <span className="hidden xs:inline">{t("previous")}</span>
            </Button>
            <div className="flex items-center gap-2" role="tablist" aria-label="Slides">
              {slides.map((slide, index) => (
                <button key={slide.id} aria-label={`Slide ${index + 1}`} aria-selected={index === currentSlide} onClick={() => setCurrentSlide(index)} className={`h-2.5 rounded-full transition-all duration-300 ${index === currentSlide ? "w-8 bg-primary" : "w-2.5 bg-muted-foreground/25 hover:bg-muted-foreground/45"}`} />
              ))}
            </div>
            <Button variant="outline" size="sm" onClick={nextSlide} className="gap-2 rounded-xl bg-background/60 backdrop-blur">
              <span className="hidden xs:inline">{t("next")}</span> <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          <motion.div className="mt-8" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <Button onClick={() => router.push("/role-selection")} size="lg" className="h-14 w-full rounded-2xl text-base font-semibold shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 hover:shadow-xl">
              {t("getStarted")} <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>
          <p className="mt-4 text-center text-xs text-muted-foreground">A smarter community for sustainable living</p>
        </div>
      </main>
    </div>
  )
}
