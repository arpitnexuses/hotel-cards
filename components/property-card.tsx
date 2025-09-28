import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Home, Bed, Bath, TrendingUp, Shield, Maximize, Users } from "lucide-react"
import Image from "next/image"

interface PropertyCardProps {
  property: {
    name: string
    description: string
    location: string
    propertyType: string
    size: string
    bedrooms: string
    bathrooms: string
    amenities: string
    investmentRange: string
    roi: string
    riskLevel: string
    status: string
    picturesDriveLink?: string
  }
  imageIndex: number
}

export function PropertyCard({ property, imageIndex }: PropertyCardProps) {
  // Image mapping for each card (0-based index)
  const imageFiles = [
    "1.jpeg",
    "2.jpg", 
    "3.jpeg",
    "4.webp",
    "5.webp",
    "6.jpeg",
    "7.webp",
    "8.webp",
    "9.webp",
    "10.jpg",
    "11.webp",
    "12.jpg"
  ]

  const getRiskColor = (risk: string) => {
    switch (risk.toLowerCase()) {
      case "low":
        return "bg-[#998249]/10 text-[#998249] border-[#998249]/30"
      case "moderate":
        return "bg-[#111111]/10 text-[#111111] border-[#111111]/30"
      case "high":
        return "bg-[#000000]/10 text-[#000000] border-[#000000]/30"
      default:
        return "bg-[#111111]/10 text-[#111111] border-[#111111]/30"
    }
  }

  const getStatusColor = (status: string) => {
    if (status.toLowerCase().includes("available")) {
      return "bg-[#998249]/10 text-[#998249] border-[#998249]/30"
    } else if (status.toLowerCase().includes("reserved")) {
      return "bg-[#111111]/10 text-[#111111] border-[#111111]/30"
    } else if (status.toLowerCase().includes("sold")) {
      return "bg-[#000000]/10 text-[#000000] border-[#000000]/30"
    }
    return "bg-[#111111]/10 text-[#111111] border-[#111111]/30"
  }

  const amenitiesList = property.amenities
    .split(",")
    .map((amenity) => amenity.trim())
    .filter((amenity) => amenity.length > 0)

  return (
    <Card className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white dark:bg-[#111111] backdrop-blur-sm hover:-translate-y-1 w-full max-w-sm mx-auto sm:max-w-none h-full flex flex-col">
      <div className="relative h-48 sm:h-56 md:h-64 lg:h-72 overflow-hidden flex-shrink-0">
        <Image
          src={`/${imageFiles[imageIndex]}`}
          alt={property.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/20 via-transparent to-transparent" />
      </div>

      <CardContent className="p-3 sm:p-4 md:p-6 space-y-3 sm:space-y-4 md:space-y-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 -mt-1">
          <div className="flex items-center gap-2">
            <Badge className={getStatusColor(property.status)} variant="secondary">
              <span className="text-xs sm:text-sm font-medium">{property.status}</span>
            </Badge>
            <Badge className={getRiskColor(property.riskLevel)} variant="secondary">
              <Shield className="w-3 h-3 mr-1" />
              <span className="text-xs sm:text-sm">{property.riskLevel} Risk</span>
            </Badge>
          </div>
          <Badge className="bg-[#998249] text-white border-0 shadow-sm">
            <TrendingUp className="w-3 h-3 mr-1" />
            <span className="text-xs sm:text-sm font-semibold">{property.roi}</span>
          </Badge>
        </div>

        <div className="space-y-2 sm:space-y-3">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-lg sm:text-xl font-bold text-balance group-hover:text-[#998249] transition-colors leading-tight text-[#111111] dark:text-white flex-1">
              {property.name}
            </h3>
            <Badge className="bg-[#111111]/10 text-[#111111] border-[#111111]/30 flex-shrink-0" variant="secondary">
              <Home className="w-3 h-3 mr-1" />
              <span className="text-xs">{property.propertyType}</span>
            </Badge>
          </div>
          <div className="flex items-center text-[#111111]/70 dark:text-white/70 text-xs sm:text-sm">
            <MapPin className="w-3 sm:w-4 h-3 sm:h-4 mr-2 text-[#998249] flex-shrink-0" />
            <span className="font-medium truncate">{property.location}</span>
          </div>
          <p className="text-xs sm:text-sm text-[#111111]/70 dark:text-white/70 line-clamp-2 text-pretty leading-relaxed">
            {property.description}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:gap-3 md:gap-4 py-3 sm:py-4 border-y border-[#111111]/10 dark:border-white/10">
          <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
            <Maximize className="w-3 sm:w-4 h-3 sm:h-4 text-[#998249] flex-shrink-0" />
            <div className="flex flex-col min-w-0">
              <span className="text-[#111111]/70 dark:text-white/70 text-xs">Size</span>
              <span className="font-semibold text-[#111111] dark:text-white text-xs sm:text-sm truncate">
                {property.size} sq ft
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
            <Bed className="w-3 sm:w-4 h-3 sm:h-4 text-[#998249] flex-shrink-0" />
            <div className="flex flex-col min-w-0">
              <span className="text-[#111111]/70 dark:text-white/70 text-xs">Bedrooms</span>
              <span className="font-semibold text-[#111111] dark:text-white text-xs sm:text-sm truncate">
                {property.bedrooms}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
            <Bath className="w-3 sm:w-4 h-3 sm:h-4 text-[#998249] flex-shrink-0" />
            <div className="flex flex-col min-w-0">
              <span className="text-[#111111]/70 dark:text-white/70 text-xs">Bathrooms</span>
              <span className="font-semibold text-[#111111] dark:text-white text-xs sm:text-sm truncate">
                {property.bathrooms}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
            <Users className="w-3 sm:w-4 h-3 sm:h-4 text-[#998249] flex-shrink-0" />
            <div className="flex flex-col min-w-0">
              <span className="text-[#111111]/70 dark:text-white/70 text-xs">Investment</span>
              <span className="font-semibold text-xs text-[#998249] truncate">{property.investmentRange}</span>
            </div>
          </div>
        </div>

        <div className="space-y-3 sm:space-y-4 bg-[#998249]/5 dark:bg-[#998249]/10 p-3 sm:p-4 rounded-lg border border-[#998249]/20">
          <div className="flex items-center justify-between">
            <span className="text-xs sm:text-sm font-medium text-[#111111]/70 dark:text-white/70">
              Investment Range
            </span>
            <span className="font-bold text-sm sm:text-lg text-[#998249] text-right">{property.investmentRange}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-xs sm:text-sm font-medium text-[#111111]/70 dark:text-white/70">Expected ROI</span>
            <div className="flex items-center gap-1 sm:gap-2">
              <TrendingUp className="w-3 sm:w-4 h-3 sm:h-4 text-[#998249]" />
              <span className="font-bold text-[#998249] text-sm sm:text-lg">{property.roi}</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-xs sm:text-sm font-medium text-[#111111]/70 dark:text-white/70">Risk Level</span>
            <Badge className={getRiskColor(property.riskLevel)} variant="secondary">
              <Shield className="w-3 h-3 mr-1" />
              <span className="text-xs sm:text-sm">{property.riskLevel}</span>
            </Badge>
          </div>
        </div>

        <div className="space-y-2 sm:space-y-3 flex-1 flex flex-col justify-end">
          <div className="flex items-center justify-between">
            <span className="text-xs sm:text-sm font-medium text-[#111111]/70 dark:text-white/70">Key Amenities</span>
            <span className="text-xs text-[#111111]/70 dark:text-white/70">{amenitiesList.length} features</span>
          </div>
          <div className="flex flex-wrap gap-1 sm:gap-2">
            {amenitiesList.slice(0, 3).map((amenity, index) => (
              <Badge
                key={index}
                variant="outline"
                className="text-xs px-1 sm:px-2 py-1 bg-[#998249]/5 border-[#998249]/20 text-[#998249] truncate max-w-[120px] sm:max-w-none"
              >
                {amenity}
              </Badge>
            ))}
            {amenitiesList.length > 3 && (
              <Badge
                variant="outline"
                className="text-xs px-1 sm:px-2 py-1 bg-[#111111]/5 border-[#111111]/20 text-[#111111] dark:bg-white/5 dark:border-white/20 dark:text-white"
              >
                +{amenitiesList.length - 3} more
              </Badge>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
