"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { TopBar } from "@/components/top-bar"
import { useLanguage } from "@/contexts/language-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, UserPlus, User, Phone, Building } from "lucide-react"
import { useRouter } from "next/navigation"

interface Member {
  id: number
  name: string
  role: string
  contact: string
  company?: string
  details?: string
}

export default function MembersPage() {
  const { t } = useLanguage()
  const router = useRouter()
  const [showForm, setShowForm] = useState(false)
  const [members, setMembers] = useState<Member[]>([
    {
      id: 1,
      name: "John Doe",
      role: "Resident",
      contact: "+91 9876543210",
      company: "Tech Corp",
      details: "Software Engineer",
    },
    {
      id: 2,
      name: "Jane Smith",
      role: "Owner",
      contact: "+91 9876543211",
      details: "Apartment Owner",
    },
  ])

  const [formData, setFormData] = useState({
    name: "",
    role: "",
    contact: "",
    company: "",
    details: "",
  })

  const goBack = () => {
    router.push("/apartment")
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newMember: Member = {
      id: Date.now(),
      name: formData.name,
      role: formData.role,
      contact: formData.contact,
      company: formData.company || undefined,
      details: formData.details || undefined,
    }
    setMembers((prev) => [...prev, newMember])
    setFormData({ name: "", role: "", contact: "", company: "", details: "" })
    setShowForm(false)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-card to-background">
      <TopBar />

      <main className="container mx-auto px-4 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={goBack} className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Apartment
              </Button>
              <h1 className="text-2xl font-bold text-primary">Apartment Members</h1>
            </div>

            <Button
              onClick={() => setShowForm(!showForm)}
              className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 gap-2"
            >
              <UserPlus className="h-4 w-4" />
              Add Member
            </Button>
          </div>

          {/* Add Member Form */}
          {showForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-6"
            >
              <Card>
                <CardHeader>
                  <CardTitle>Add New Member</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="memberName">Member Name *</Label>
                        <Input
                          id="memberName"
                          type="text"
                          value={formData.name}
                          onChange={(e) => handleInputChange("name", e.target.value)}
                          placeholder="Enter member name"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="role">Role *</Label>
                        <Input
                          id="role"
                          type="text"
                          value={formData.role}
                          onChange={(e) => handleInputChange("role", e.target.value)}
                          placeholder="e.g., Resident, Owner, Tenant"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="contact">Contact Number *</Label>
                        <Input
                          id="contact"
                          type="tel"
                          value={formData.contact}
                          onChange={(e) => handleInputChange("contact", e.target.value)}
                          placeholder="Enter contact number"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="company">Company/Organization</Label>
                        <Input
                          id="company"
                          type="text"
                          value={formData.company}
                          onChange={(e) => handleInputChange("company", e.target.value)}
                          placeholder="Enter company name (optional)"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="details">Extra Details</Label>
                      <Textarea
                        id="details"
                        value={formData.details}
                        onChange={(e) => handleInputChange("details", e.target.value)}
                        placeholder="Additional information about the member"
                        rows={3}
                      />
                    </div>

                    <div className="flex gap-4">
                      <Button type="submit" className="bg-gradient-to-r from-primary to-primary/80">
                        Add Member
                      </Button>
                      <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                        Cancel
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Members List */}
          <div className="grid gap-4">
            {members.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <Card className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center flex-shrink-0">
                        <User className="h-6 w-6 text-white" />
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-lg">{member.name}</h3>
                          <span className="text-sm bg-primary/10 text-primary px-2 py-1 rounded-full">
                            {member.role}
                          </span>
                        </div>

                        <div className="space-y-1 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Phone className="h-4 w-4" />
                            <span>{member.contact}</span>
                          </div>

                          {member.company && (
                            <div className="flex items-center gap-2">
                              <Building className="h-4 w-4" />
                              <span>{member.company}</span>
                            </div>
                          )}

                          {member.details && <p className="mt-2 text-foreground">{member.details}</p>}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  )
}
