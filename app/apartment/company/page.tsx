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
import { ArrowLeft, Building, Plus, MapPin, Phone, Mail, User } from "lucide-react"
import { useRouter } from "next/navigation"

interface Company {
  id: number
  name: string
  address: string
  contactPerson: string
  phone: string
  email: string
  details?: string
}

export default function CompanyPage() {
  const { t } = useLanguage()
  const router = useRouter()
  const [showForm, setShowForm] = useState(false)
  const [companies, setCompanies] = useState<Company[]>([
    {
      id: 1,
      name: "GreenClean Services",
      address: "123 Eco Street, Green City",
      contactPerson: "Raj Kumar",
      phone: "+91 9876543210",
      email: "raj@greenclean.com",
      details: "Professional cleaning and waste management services",
    },
  ])

  const [formData, setFormData] = useState({
    name: "",
    address: "",
    contactPerson: "",
    phone: "",
    email: "",
    details: "",
  })

  const goBack = () => {
    router.push("/apartment")
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newCompany: Company = {
      id: Date.now(),
      name: formData.name,
      address: formData.address,
      contactPerson: formData.contactPerson,
      phone: formData.phone,
      email: formData.email,
      details: formData.details || undefined,
    }
    setCompanies((prev) => [...prev, newCompany])
    setFormData({ name: "", address: "", contactPerson: "", phone: "", email: "", details: "" })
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
              <h1 className="text-2xl font-bold text-secondary">Company Details</h1>
            </div>

            <Button
              onClick={() => setShowForm(!showForm)}
              className="bg-gradient-to-r from-secondary to-secondary/80 hover:from-secondary/90 hover:to-secondary/70 gap-2"
            >
              <Plus className="h-4 w-4" />
              Add Company
            </Button>
          </div>

          {/* Add Company Form */}
          {showForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-6"
            >
              <Card>
                <CardHeader>
                  <CardTitle>Add New Company</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="companyName">Company Name *</Label>
                      <Input
                        id="companyName"
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        placeholder="Enter company name"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="address">Address *</Label>
                      <Input
                        id="address"
                        type="text"
                        value={formData.address}
                        onChange={(e) => handleInputChange("address", e.target.value)}
                        placeholder="Enter company address"
                        required
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="contactPerson">Contact Person *</Label>
                        <Input
                          id="contactPerson"
                          type="text"
                          value={formData.contactPerson}
                          onChange={(e) => handleInputChange("contactPerson", e.target.value)}
                          placeholder="Enter contact person name"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value)}
                          placeholder="Enter phone number"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        placeholder="Enter email address"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="details">Extra Details</Label>
                      <Textarea
                        id="details"
                        value={formData.details}
                        onChange={(e) => handleInputChange("details", e.target.value)}
                        placeholder="Additional information about the company"
                        rows={3}
                      />
                    </div>

                    <div className="flex gap-4">
                      <Button type="submit" className="bg-gradient-to-r from-secondary to-secondary/80">
                        Add Company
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

          {/* Companies List */}
          <div className="grid gap-4">
            {companies.map((company, index) => (
              <motion.div
                key={company.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <Card className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-secondary to-secondary/80 flex items-center justify-center flex-shrink-0">
                        <Building className="h-6 w-6 text-white" />
                      </div>

                      <div className="flex-1">
                        <h3 className="font-semibold text-xl mb-3 text-secondary">{company.name}</h3>

                        <div className="space-y-2 text-sm">
                          <div className="flex items-start gap-2">
                            <MapPin className="h-4 w-4 mt-0.5 text-muted-foreground flex-shrink-0" />
                            <span className="text-muted-foreground">{company.address}</span>
                          </div>

                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4 text-muted-foreground" />
                            <span className="text-muted-foreground">{company.contactPerson}</span>
                          </div>

                          <div className="flex items-center gap-2">
                            <Phone className="h-4 w-4 text-muted-foreground" />
                            <span className="text-muted-foreground">{company.phone}</span>
                          </div>

                          <div className="flex items-center gap-2">
                            <Mail className="h-4 w-4 text-muted-foreground" />
                            <span className="text-muted-foreground">{company.email}</span>
                          </div>

                          {company.details && (
                            <p className="mt-3 text-foreground bg-muted/30 p-3 rounded-lg">{company.details}</p>
                          )}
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
