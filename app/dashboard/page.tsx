"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { TopBar } from "@/components/top-bar"
import { useLanguage } from "@/contexts/language-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { MapPin, Mic, Camera, Newspaper, Heart, MessageCircle, Share2, Play, FileText, ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function DashboardPage() {
  const { t } = useLanguage()
  const router = useRouter()

  const [userRole, setUserRole] = useState<string | null>(null)
  const [showComplaintForm, setShowComplaintForm] = useState(false)
  const [complaintData, setComplaintData] = useState({
    entityType: "",
    entityId: "",
    description: "",
  })
  const [entityWarnings, setEntityWarnings] = useState<any[]>([])

  const [isListening, setIsListening] = useState(false)
  const [analysisResult, setAnalysisResult] = useState<string | null>(null)
  const [newsFeed, setNewsFeed] = useState([
    {
      id: 1,
      author: "Green Community",
      avatar: "GC",
      content:
        "Great news! Our colony has achieved 90% waste segregation this month. Keep up the excellent work everyone!",
      image: "/waste-segregation-community-achievement.jpg",
      likes: 24,
      comments: ["Amazing work!", "So proud of our community", "How can we reach 100%?"],
      timestamp: "2 hours ago",
      liked: false,
      location: "Hyderabad",
    },
    {
      id: 2,
      author: "EcoWarrior",
      avatar: "EW",
      content: "Reminder: Tomorrow is the monthly cleanup drive at the park. Let's make our neighborhood shine! 🌱",
      video: "/community-cleanup-drive-park.jpg",
      likes: 18,
      comments: ["Count me in!", "What time does it start?", "I'll bring extra gloves"],
      timestamp: "5 hours ago",
      liked: true,
      location: "Bangalore",
    },
    {
      id: 3,
      author: "WasteWatcher",
      avatar: "WW",
      content: "Check out this innovative composting technique I learned! Perfect for apartment dwellers. 🏠♻️",
      image: "/apartment-composting-technique-innovation.jpg",
      likes: 32,
      comments: ["This is brilliant!", "Can you share the tutorial?", "Trying this weekend!"],
      timestamp: "1 day ago",
      liked: false,
      location: "Chennai",
    },
  ])
  const [newComment, setNewComment] = useState("")

  useEffect(() => {
    // Check if user role is stored in localStorage from auth flow
    const storedRole = localStorage.getItem("userRole")
    if (storedRole) {
      setUserRole(storedRole)
    } else {
      // Default to citizen if no role found
      setUserRole("citizen")
    }
  }, [])

  const handleComplaintSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Complaint submitted:", complaintData)
    alert("Complaint registered successfully!")
    setShowComplaintForm(false)
    setComplaintData({ entityType: "", entityId: "", description: "" })
  }

  const handleEntityTypeChange = (value: string) => {
    setComplaintData((prev) => ({ ...prev, entityType: value, entityId: "" }))

    // Mock data for warnings and penalties based on entity type
    if (value === "apartment") {
      setEntityWarnings([
        { type: "Waste Segregation", count: 3, penalties: "₹500" },
        { type: "Improper Disposal", count: 1, penalties: "₹200" },
      ])
    } else if (value === "company") {
      setEntityWarnings([
        { type: "Segregation Violation", count: 5, penalties: "₹2000" },
        { type: "Hazardous Waste", count: 2, penalties: "₹1500" },
      ])
    } else {
      setEntityWarnings([])
    }
  }

  const handleVoiceAssistance = () => {
    setIsListening(!isListening)
    // Simulate voice recognition
    if (!isListening) {
      setTimeout(() => {
        setIsListening(false)
        alert("Voice command processed: 'Show me nearby scrap shops'")
      }, 3000)
    }
  }

  const handleImageAnalysis = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Simulate AI analysis
      setTimeout(() => {
        const results = ["Wet Waste", "Dry Waste", "Recyclable", "Hazardous"]
        const randomResult = results[Math.floor(Math.random() * results.length)]
        setAnalysisResult(randomResult)
      }, 2000)
    }
  }

  const handleLike = (postId: number) => {
    setNewsFeed((prev) =>
      prev.map((post) =>
        post.id === postId
          ? { ...post, liked: !post.liked, likes: post.liked ? post.likes - 1 : post.likes + 1 }
          : post,
      ),
    )
  }

  const handleComment = (postId: number) => {
    if (newComment.trim()) {
      setNewsFeed((prev) =>
        prev.map((post) => (post.id === postId ? { ...post, comments: [...post.comments, newComment] } : post)),
      )
      setNewComment("")
    }
  }

  const handleShare = (postId: number) => {
    navigator.clipboard.writeText(`${window.location.origin}/post/${postId}`)
    alert("Link copied to clipboard!")
  }

  if (showComplaintForm) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-card to-background">
        <TopBar showDashboardFeatures={true} />

        <main className="container mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto"
          >
            <Button variant="ghost" onClick={() => setShowComplaintForm(false)} className="mb-6 gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Button>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  Register Complaint
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleComplaintSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="entityType">Select Entity Type</Label>
                    <Select value={complaintData.entityType} onValueChange={handleEntityTypeChange}>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose Apartment/House or Company" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="apartment">Apartment/House</SelectItem>
                        <SelectItem value="company">Company</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {complaintData.entityType && (
                    <div className="space-y-2">
                      <Label htmlFor="entityId">
                        {complaintData.entityType === "apartment" ? "House/Apartment ID" : "Company ID"}
                      </Label>
                      <Input
                        id="entityId"
                        value={complaintData.entityId}
                        onChange={(e) => setComplaintData((prev) => ({ ...prev, entityId: e.target.value }))}
                        placeholder={`Enter ${complaintData.entityType === "apartment" ? "house/apartment" : "company"} ID`}
                        required
                      />
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="description">Complaint Description</Label>
                    <textarea
                      id="description"
                      value={complaintData.description}
                      onChange={(e) => setComplaintData((prev) => ({ ...prev, description: e.target.value }))}
                      placeholder="Describe the waste segregation issue..."
                      className="w-full p-3 border rounded-md min-h-[100px] resize-none"
                      required
                    />
                  </div>

                  {entityWarnings.length > 0 && (
                    <Card className="border-orange-200 bg-orange-50">
                      <CardHeader>
                        <CardTitle className="text-sm text-orange-800">
                          Current Warnings & Penalties for{" "}
                          {complaintData.entityType === "apartment" ? "Apartment/House" : "Company"} ID:{" "}
                          {complaintData.entityId}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {entityWarnings.map((warning, index) => (
                            <div key={index} className="flex justify-between items-center p-2 bg-white rounded border">
                              <div>
                                <span className="font-medium text-sm">{warning.type}</span>
                                <Badge variant="outline" className="ml-2 text-xs">
                                  {warning.count} warnings
                                </Badge>
                              </div>
                              <span className="text-sm font-semibold text-red-600">{warning.penalties}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  <Button type="submit" className="w-full" size="lg">
                    File Complaint
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-card to-background">
      <TopBar showDashboardFeatures={true} />

      <main className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Gconnect Dashboard
            </h1>
            <p className="text-muted-foreground text-pretty">
              Connect with your community and explore city-wide eco initiatives
            </p>
          </motion.div>

          <motion.div
            className={`grid gap-4 mb-8 ${userRole === "worker" ? "grid-cols-2 md:grid-cols-5" : "grid-cols-2 md:grid-cols-4"}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            {/* ScrapShop Near Me */}
            <Card
              className="cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-105"
              onClick={() => router.push("/scrapshop")}
            >
              <CardContent className="p-4 text-center">
                <MapPin className="h-8 w-8 mx-auto mb-2 text-primary" />
                <p className="text-sm font-medium">ScrapShop Near Me</p>
                <p className="text-xs text-muted-foreground mt-1">Find nearby recycling centers</p>
              </CardContent>
            </Card>

            {/* Voice Assistance */}
            <Card
              className="cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-105"
              onClick={handleVoiceAssistance}
            >
              <CardContent className="p-4 text-center">
                <Mic
                  className={`h-8 w-8 mx-auto mb-2 ${isListening ? "text-red-500 animate-pulse" : "text-primary"}`}
                />
                <p className="text-sm font-medium">{isListening ? "Listening..." : "Voice Assistance"}</p>
                <p className="text-xs text-muted-foreground mt-1">Ask about waste management</p>
              </CardContent>
            </Card>

            {/* Image Analysis */}
            <Card className="cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-105">
              <CardContent className="p-4 text-center">
                <label htmlFor="image-upload" className="cursor-pointer">
                  <Camera className="h-8 w-8 mx-auto mb-2 text-primary" />
                  <p className="text-sm font-medium">Image Analysis</p>
                  <p className="text-xs text-muted-foreground mt-1">AI waste classification</p>
                </label>
                <input
                  id="image-upload"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageAnalysis}
                />
              </CardContent>
            </Card>

            {userRole === "worker" && (
              <Card
                className="cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-105"
                onClick={() => setShowComplaintForm(true)}
              >
                <CardContent className="p-4 text-center">
                  <FileText className="h-8 w-8 mx-auto mb-2 text-primary" />
                  <p className="text-sm font-medium">Register Complaint</p>
                  <p className="text-xs text-muted-foreground mt-1">Report waste segregation issues</p>
                </CardContent>
              </Card>
            )}

            {/* News Feed */}
            <Card className="cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-105">
              <CardContent className="p-4 text-center">
                <Newspaper className="h-8 w-8 mx-auto mb-2 text-primary" />
                <p className="text-sm font-medium">News Feed</p>
                <p className="text-xs text-muted-foreground mt-1">City-wide eco updates</p>
              </CardContent>
            </Card>
          </motion.div>

          {analysisResult && (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="mb-8">
              <Card className="border-2 border-primary">
                <CardContent className="p-4 text-center">
                  <h3 className="font-bold text-lg mb-2">Analysis Result</h3>
                  <Badge variant="secondary" className="text-lg px-4 py-2">
                    {analysisResult}
                  </Badge>
                  <Button variant="ghost" size="sm" className="ml-4" onClick={() => setAnalysisResult(null)}>
                    Clear
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          )}

          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Newspaper className="h-5 w-5 text-primary" />
                  Community News Feed - Across City
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 max-h-96 overflow-y-auto">
                {newsFeed.map((post) => (
                  <Card key={post.id} className="border-l-4 border-l-primary/20">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3 mb-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
                          <span className="text-white text-sm font-bold">{post.avatar}</span>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-medium">{post.author}</h4>
                            <Badge variant="outline" className="text-xs">
                              {post.location}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{post.timestamp}</p>
                        </div>
                      </div>

                      <p className="mb-4">{post.content}</p>

                      {/* Media content */}
                      {post.image && (
                        <img
                          src={post.image || "/placeholder.svg"}
                          alt="Post content"
                          className="w-full h-48 object-cover rounded-lg mb-4"
                        />
                      )}
                      {post.video && (
                        <div className="relative w-full h-48 bg-muted rounded-lg mb-4 flex items-center justify-center">
                          <Play className="h-12 w-12 text-primary" />
                          <span className="absolute bottom-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
                            Video
                          </span>
                        </div>
                      )}

                      <div className="flex items-center gap-4 mb-3">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleLike(post.id)}
                          className={`gap-2 ${post.liked ? "text-red-500" : ""}`}
                        >
                          <Heart className={`h-4 w-4 ${post.liked ? "fill-current" : ""}`} />
                          {post.likes}
                        </Button>
                        <Button variant="ghost" size="sm" className="gap-2">
                          <MessageCircle className="h-4 w-4" />
                          {post.comments.length}
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => handleShare(post.id)} className="gap-2">
                          <Share2 className="h-4 w-4" />
                          Share
                        </Button>
                      </div>

                      <div className="space-y-2">
                        {post.comments.slice(0, 2).map((comment, index) => (
                          <div key={index} className="bg-muted p-2 rounded text-sm">
                            <span className="font-medium">User{index + 1}:</span> {comment}
                          </div>
                        ))}
                        {post.comments.length > 2 && (
                          <Button variant="ghost" size="sm" className="text-xs">
                            View all {post.comments.length} comments
                          </Button>
                        )}
                        <div className="flex gap-2">
                          <Input
                            placeholder="Add a comment..."
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            onKeyPress={(e) => e.key === "Enter" && handleComment(post.id)}
                            className="text-sm"
                          />
                          <Button size="sm" onClick={() => handleComment(post.id)}>
                            Post
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </main>
    </div>
  )
}
