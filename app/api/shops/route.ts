import { NextResponse } from "next/server"

// Mock scrap shops data
const scrapShops = [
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

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const lat = searchParams.get("lat")
  const lng = searchParams.get("lng")

  // In a real app, you would filter shops based on location
  // and calculate actual distances

  return NextResponse.json({
    shops: scrapShops,
    userLocation: lat && lng ? { lat: Number.parseFloat(lat), lng: Number.parseFloat(lng) } : null,
  })
}
