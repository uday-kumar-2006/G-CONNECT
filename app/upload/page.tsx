"use client"

import type React from "react"

import { useState, useRef } from "react"
import { motion } from "framer-motion"
import { TopBar } from "@/components/top-bar"
import { useLanguage } from "@/contexts/language-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Upload, Camera, MessageSquare, Lightbulb, Sparkles, X, Calendar, ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"

interface UploadItem {
  id: number
  category: "complaints" | "ideas" | "activities"
  title: string
  description: string
  image?: string
  timestamp: string
}

export default function UploadPage() {
  const { t } = useLanguage()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("complaints")
  const [uploads, setUploads] = useState<UploadItem[]>([
    {
      id: 1,
      category: "complaints",
      title: "Broken Street Light",
      description: "The street light near Block A has been broken for a week, making it unsafe at night.",
      timestamp: "2 hours ago",
    },
    {
      id: 2,
      category: "ideas",
      title: "Community Garden",
      description: "We could convert the empty plot near the playground into a community garden for residents.",
      timestamp: "1 day ago",
    },
    {
      id: 3,
      category: "activities",
      title: "Weekend Cleanup Drive",
      description: "Organized a cleanup drive in the park area with 20+ volunteers. Collected 50kg of waste.",
      timestamp: "3 days ago",
    },
  ])

  const [currentUpload, setCurrentUpload] = useState({
    description: "",
    image: null as File | null,
    imagePreview: null as string | null,
  })

  const fileInputRef = useRef<HTMLInputElement>(null)

  const goBack = () => {
    router.push("/dashboard")
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setCurrentUpload((prev) => ({ ...prev, image: file }))
      const reader = new FileReader()
      reader.onload = (e) => {
        setCurrentUpload((prev) => ({ ...prev, imagePreview: e.target?.result as string }))
      }
      reader.readAsDataURL(file)
    }
  }

  const removeImage = () => {
    setCurrentUpload((prev) => ({ ...prev, image: null, imagePreview: null }))
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!currentUpload.description.trim()) return

    const newUpload: UploadItem = {
      id: Date.now(),
      category: activeTab as "complaints" | "ideas" | "activities",
      title: currentUpload.description.slice(0, 50) + (currentUpload.description.length > 50 ? "..." : ""),
      description: currentUpload.description,
      image: currentUpload.imagePreview || undefined,
      timestamp: "Just now",
    }

    setUploads((prev) => [newUpload, ...prev])
    setCurrentUpload({ description: "", image: null, imagePreview: null })
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const getTabIcon = (tab: string) => {
    switch (tab) {
      case "complaints":
        return MessageSquare
      case "ideas":
        return Lightbulb
      case "activities":
        return Sparkles
      default:
        return Upload
    }
  }

  const getTabColor = (tab: string) => {
    switch (tab) {
      case "complaints":
        return "text-destructive"
      case "ideas":
        return "text-primary"
      case "activities":
        return "text-secondary"
      default:
        return "text-muted-foreground"
    }
  }

  const getCategoryBadge = (category: string) => {
    switch (category) {
      case "complaints":
        return <Badge variant="destructive">Complaint</Badge>
      case "ideas":
        return <Badge className="bg-primary text-primary-foreground">Idea</Badge>
      case "activities":
        return <Badge className="bg-secondary text-secondary-foreground">Activity</Badge>
      default:
        return <Badge variant="secondary">{category}</Badge>
    }
  }

  const filteredUploads = uploads.filter((upload) => upload.category === activeTab)

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-card to-background">
      <TopBar />

      <main className="container mx-auto px-4 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          {/* Header */}
          <div className="flex items-center gap-4 mb-6">
            <Button variant="ghost" onClick={goBack} className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Button>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Community Uploads
              </h1>
              <p className="text-sm text-muted-foreground">Share complaints, ideas, and activities</p>
            </div>
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="complaints" className="gap-2">
                <MessageSquare className="h-4 w-4" />
                {t("complaints")}
              </TabsTrigger>
              <TabsTrigger value="ideas" className="gap-2">
                <Lightbulb className="h-4 w-4" />
                {t("innovativeIdeas")}
              </TabsTrigger>
              <TabsTrigger value="activities" className="gap-2">
                <Sparkles className="h-4 w-4" />
                {t("cleaningActivities")}
              </TabsTrigger>
            </TabsList>

            {/* Upload Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-6"
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    {(() => {
                      const Icon = getTabIcon(activeTab)
                      return <Icon className={`h-5 w-5 ${getTabColor(activeTab)}`} />
                    })()}
                    Upload {activeTab === "complaints" ? "Complaint" : activeTab === "ideas" ? "Idea" : "Activity"}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Image Upload */}
                    <div className="space-y-2">
                      <Label>{t("uploadPhoto")}</Label>
                      <div className="border-2 border-dashed border-border rounded-lg p-4">
                        {currentUpload.imagePreview ? (
                          <div className="relative">
                            <img
                              src={currentUpload.imagePreview || "/placeholder.svg"}
                              alt="Preview"
                              className="w-full h-48 object-cover rounded-lg"
                            />
                            <Button
                              type="button"
                              variant="destructive"
                              size="sm"
                              className="absolute top-2 right-2"
                              onClick={removeImage}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        ) : (
                          <div
                            className="text-center py-8 cursor-pointer hover:bg-muted/50 rounded-lg transition-colors"
                            onClick={() => fileInputRef.current?.click()}
                          >
                            <Camera className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                            <p className="text-muted-foreground">Click to upload photo</p>
                            <p className="text-sm text-muted-foreground mt-1">JPG, PNG up to 10MB</p>
                          </div>
                        )}
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                      </div>
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                      <Label htmlFor="description">{t("description")} *</Label>
                      <Textarea
                        id="description"
                        value={currentUpload.description}
                        onChange={(e) => setCurrentUpload((prev) => ({ ...prev, description: e.target.value }))}
                        placeholder={`Describe your ${activeTab === "complaints" ? "complaint" : activeTab === "ideas" ? "innovative idea" : "cleaning activity"}...`}
                        rows={4}
                        required
                      />
                    </div>

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 gap-2"
                      disabled={!currentUpload.description.trim()}
                    >
                      <Upload className="h-4 w-4" />
                      {t("submit")}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Uploaded Items */}
            <TabsContent value={activeTab} className="mt-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">
                  Recent {activeTab === "complaints" ? "Complaints" : activeTab === "ideas" ? "Ideas" : "Activities"}
                </h3>

                {filteredUploads.length === 0 ? (
                  <Card>
                    <CardContent className="text-center py-8">
                      <div className="text-muted-foreground">
                        {(() => {
                          const Icon = getTabIcon(activeTab)
                          return <Icon className="h-12 w-12 mx-auto mb-4 opacity-50" />
                        })()}
                        <p>No {activeTab} uploaded yet</p>
                        <p className="text-sm">Be the first to share!</p>
                      </div>
                    </CardContent>
                  </Card>
                ) : (
                  filteredUploads.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 * index }}
                    >
                      <Card className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex items-start gap-4">
                            {item.image && (
                              <img
                                src={item.image || "/placeholder.svg"}
                                alt="Upload"
                                className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                              />
                            )}
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <h4 className="font-semibold">{item.title}</h4>
                                {getCategoryBadge(item.category)}
                              </div>
                              <p className="text-sm text-muted-foreground mb-2">{item.description}</p>
                              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <Calendar className="h-3 w-3" />
                                <span>{item.timestamp}</span>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))
                )}
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </main>
    </div>
  )
}
