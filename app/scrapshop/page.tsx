"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { TopBar } from "@/components/top-bar"
import { useLanguage } from "@/contexts/language-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Navigation, Phone, Clock, Star, ArrowLeft, Loader2 } from "lucide-react"
import { useRouter } from "next/navigation"

interface ScrapShop {
  id: number
  name: string
  address: string
  phone: string
  rating: number
  distance: string
  openHours: string
  specialties: string[]
  lat: number
  lng: number
}

// Mock scrap shops data
const mockScrapShops: ScrapShop[] = [
  {
    id: 1,
    name: "Green Recyclers",
    address: "123 Eco Street, Green Valley",
    phone: "+91 9876543210",
    rating: 4.5,
    distance: "0.8 km",
    openHours: "9:00 AM - 6:00 PM",
    specialties: ["Paper", "Plastic", "Metal"],
    lat: 17.385044,
    lng: 78.486671,
  },
  {
    id: 2,
    name: "Eco Waste Solutions",
    address: "456 Recycle Road, Eco City",
    phone: "+91 9876543211",
    rating: 4.2,
    distance: "1.2 km",
    openHours: "8:00 AM - 7:00 PM",
    specialties: ["Electronics", "Batteries", "Glass"],
    lat: 17.395044,
    lng: 78.496671,
  },
  {
    id: 3,
    name: "Sustainable Scraps",
    address: "789 Green Lane, Eco Park",
    phone: "+91 9876543212",
    rating: 4.8,
    distance: "2.1 km",
    openHours: "10:00 AM - 5:00 PM",
    specialties: ["Cardboard", "Aluminum", "Copper"],
    lat: 17.375044,
    lng: 78.476671,
  },
]

export default function ScrapShopPage() {
  const { t } = useLanguage()
  const router = useRouter()
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [locationError, setLocationError] = useState<string | null>(null)
  const [isLoadingLocation, setIsLoadingLocation] = useState(false)
  const [selectedShop, setSelectedShop] = useState<ScrapShop | null>(null)

  const goBack = () => {
    router.push("/dashboard")
  }

  const requestLocation = () => {
    setIsLoadingLocation(true)
    setLocationError(null)

    if (!navigator.geolocation) {
      setLocationError("Geolocation is not supported by this browser")
      setIsLoadingLocation(false)
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        })
        setIsLoadingLocation(false)
      },
      (error) => {
        let errorMessage = "Unable to retrieve your location"
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = "Location access denied by user"
            break
          case error.POSITION_UNAVAILABLE:
            errorMessage = "Location information is unavailable"
            break
          case error.TIMEOUT:
            errorMessage = "Location request timed out"
            break
        }
        setLocationError(errorMessage)
        setIsLoadingLocation(false)
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      },
    )
  }

  const openInMaps = (shop: ScrapShop) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${shop.lat},${shop.lng}&travelmode=driving`
    window.open(url, "_blank")
  }

  const callShop = (phone: string) => {
    window.open(`tel:${phone}`)
  }

  useEffect(() => {
    // Auto-request location on page load
    requestLocation()
  }, [])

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
                {t("scrapShopNearMe")}
              </h1>
              <p className="text-sm text-muted-foreground">Find nearby scrap shops and recycling centers</p>
            </div>
          </div>

          {/* Location Status */}
          <Card className="mb-6">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center">
                    {isLoadingLocation ? (
                      <Loader2 className="h-5 w-5 text-white animate-spin" />
                    ) : userLocation ? (
                      <Navigation className="h-5 w-5 text-white" />
                    ) : (
                      <MapPin className="h-5 w-5 text-white" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium">
                      {isLoadingLocation
                        ? "Getting your location..."
                        : userLocation
                          ? "Location found"
                          : "Location needed"}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {locationError
                        ? locationError
                        : userLocation
                          ? `${userLocation.lat.toFixed(4)}, ${userLocation.lng.toFixed(4)}`
                          : "We need your location to show nearby shops"}
                    </p>
                  </div>
                </div>
                {!userLocation && !isLoadingLocation && (
                  <Button onClick={requestLocation} size="sm" className="gap-2">
                    <Navigation className="h-4 w-4" />
                    Get Location
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Map Placeholder */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                Map View
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="w-full h-64 bg-gradient-to-br from-muted to-muted/50 rounded-lg flex items-center justify-center relative overflow-hidden">
                {/* Simulated map background */}
                <div className="absolute inset-0 opacity-20">
                  <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20"></div>
                  <div className="absolute top-4 left-4 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    <div className="w-3 h-3 bg-white rounded-full"></div>
                  </div>
                  {mockScrapShops.map((shop, index) => (
                    <div
                      key={shop.id}
                      className={`absolute w-6 h-6 bg-secondary rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform ${
                        selectedShop?.id === shop.id ? "ring-2 ring-secondary ring-offset-2" : ""
                      }`}
                      style={{
                        top: `${20 + index * 15}%`,
                        left: `${30 + index * 20}%`,
                      }}
                      onClick={() => setSelectedShop(shop)}
                    >
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                  ))}
                </div>
                <div className="text-center z-10">
                  <MapPin className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground">Interactive map coming soon!</p>
                  <p className="text-sm text-muted-foreground">Click on shop cards below to view details</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Scrap Shops List */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Nearby Scrap Shops</h3>
            {mockScrapShops.map((shop, index) => (
              <motion.div
                key={shop.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <Card
                  className={`hover:shadow-md transition-all cursor-pointer ${
                    selectedShop?.id === shop.id ? "ring-2 ring-primary ring-offset-2" : ""
                  }`}
                  onClick={() => setSelectedShop(shop)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-semibold text-lg">{shop.name}</h4>
                          <Badge variant="secondary" className="gap-1">
                            <Star className="h-3 w-3 fill-current" />
                            {shop.rating}
                          </Badge>
                          <Badge className="bg-primary/10 text-primary">{shop.distance}</Badge>
                        </div>

                        <div className="space-y-1 text-sm text-muted-foreground mb-3">
                          <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4" />
                            <span>{shop.address}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4" />
                            <span>{shop.openHours}</span>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-3">
                          {shop.specialties.map((specialty) => (
                            <Badge key={specialty} variant="outline" className="text-xs">
                              {specialty}
                            </Badge>
                          ))}
                        </div>

                        <div className="flex gap-2">
                          <Button size="sm" onClick={() => callShop(shop.phone)} className="gap-2">
                            <Phone className="h-4 w-4" />
                            Call
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => openInMaps(shop)} className="gap-2">
                            <Navigation className="h-4 w-4" />
                            Directions
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* API Route for shops */}
          <div className="mt-8 p-4 bg-muted/30 rounded-lg">
            <p className="text-sm text-muted-foreground">
              <strong>Note:</strong> This demo uses mock data. In production, shops would be fetched from{" "}
              <code className="bg-muted px-1 rounded">/api/shops</code> based on your location.
            </p>
          </div>
        </motion.div>
      </main>
    </div>
  )
}
