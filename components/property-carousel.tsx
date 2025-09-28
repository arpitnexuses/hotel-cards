"use client"

import { useState, useRef, useEffect } from "react"
import { PropertyCard } from "./property-card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Building2, TrendingUp } from "lucide-react"

const properties = [
  {
    name: "Palm Jumeirah Villa",
    description: "Ultra-luxury beachfront villa offering panoramic views",
    location: "Dubai, UAE",
    propertyType: "Villa",
    size: "7,200",
    bedrooms: "5",
    bathrooms: "6",
    amenities: "Pool, Gym, Private Beach",
    investmentRange: "AED 15M – 30M",
    roi: "6% p.a.",
    riskLevel: "Low",
    status: "Available",
    picturesDriveLink: "https://drive.google.com/drive/folders/example1",
  },
  {
    name: "Downtown Penthouse",
    description: "Ultra-luxury beachfront villa offering panoramic views",
    location: "Dubai, UAE",
    propertyType: "Penthouse",
    size: "4,000",
    bedrooms: "4",
    bathrooms: "5",
    amenities: "Concierge, Skyline Views",
    investmentRange: "AED 8M – 20M",
    roi: "6% p.a.",
    riskLevel: "Moderate",
    status: "Reserved",
    picturesDriveLink: "https://drive.google.com/drive/folders/example2",
  },
  {
    name: "Emirates Hills Mansion",
    description: "Ultra-luxury beachfront villa offering panoramic views",
    location: "Dubai, UAE",
    propertyType: "Mansion",
    size: "15,000",
    bedrooms: "8",
    bathrooms: "10",
    amenities: "Golf Access, Home Theatre",
    investmentRange: "AED 25M – 100M",
    roi: "9% p.a.",
    riskLevel: "Low",
    status: "Available",
    picturesDriveLink: "https://drive.google.com/drive/folders/example3",
  },
  {
    name: "Sobha Central",
    description: "Supreme Luxury",
    location: "Dubai,UAE",
    propertyType: "Apartments",
    size: "570-1550",
    bedrooms: "1 & 2",
    bathrooms: "1 & 2",
    amenities: "Golf Access,Green Spaces,Indoor Activities",
    investmentRange: "AED 1.9M - 3.6M",
    roi: "10% - 12% p.a.",
    riskLevel: "Low",
    status: "Available",
    picturesDriveLink: "https://drive.google.com/drive/folders/example4",
  },
  {
    name: "Sobha Yatchside Marina Residences",
    description: "Ultra Luxury Apartments Offering Island Life",
    location: "Umm Al Quwain, UAE",
    propertyType: "Apartments and Villas",
    size: "545-1229",
    bedrooms: "1 & 2",
    bathrooms: "1 & 2",
    amenities: "Golf Access, Marina Life, Yacht Club",
    investmentRange: "AED 1.3M - 3.5M",
    roi: "10% - 12%",
    riskLevel: "Low",
    status: "Available",
    picturesDriveLink: "https://drive.google.com/drive/folders/example5",
  },
  {
    name: "Sobha One",
    description: "Supreme Luxury",
    location: "Dubai, UAE",
    propertyType: "Apartments and Duplex",
    size: "700-2419",
    bedrooms: "1 - 4 BR & 2-4 Duplex",
    bathrooms: "1 - 3 BR",
    amenities: "Golf Access, Water Body",
    investmentRange: "AED 1.1M - 4.5M(Apartments)",
    roi: "10% - 12%",
    riskLevel: "Low",
    status: "Available",
    picturesDriveLink: "https://drive.google.com/drive/folders/example6",
  },
  {
    name: "Sobha Solis",
    description: "Luxury",
    location: "Dubai, UAE",
    propertyType: "Apartments",
    size: "543-1883",
    bedrooms: "1 - 3BR",
    bathrooms: "1 - 3BR",
    amenities: "Race Track, Outdoor Cinema, Pool, F&B Lounge",
    investmentRange: "AED 1.05M-3.5M",
    roi: "8% - 10%",
    riskLevel: "Moderate",
    status: "Available",
    picturesDriveLink: "https://drive.google.com/drive/folders/example7",
  },
  {
    name: "Sobha Orbis",
    description: "Luxury",
    location: "Dubai, UAE",
    propertyType: "Apartments",
    size: "545-984",
    bedrooms: "1 - 2 BR",
    bathrooms: "1 - 2 BR",
    amenities: "Jacuzzi, Resort Type Pool, Panoramic Green Views",
    investmentRange: "AED 1.50M-2.20",
    roi: "8% - 10%",
    riskLevel: "Moderate",
    status: "Available( Only 2BR)",
    picturesDriveLink: "https://drive.google.com/drive/folders/example8",
  },
  {
    name: "Danube Breez",
    description: "Ultra Luxury Apartments Water Front Living",
    location: "Dubai, UAE",
    propertyType: "Apartments",
    size: "447-1769",
    bedrooms: "Studio - 3 BR",
    bathrooms: "Studio - 3 BR",
    amenities: "Panoramic View, Jogging Track, Kids Day Care",
    investmentRange: "AED 1.3M-8M",
    roi: "10 % - 12%",
    riskLevel: "Low",
    status: "Available",
    picturesDriveLink: "https://drive.google.com/drive/folders/example9",
  },
  {
    name: "Danube Diamondz",
    description: "Supreme Luxury",
    location: "Dubai, UAE",
    propertyType: "Apartments",
    size: "460-1573",
    bedrooms: "Studio-4 BR",
    bathrooms: "Studio-4 BR",
    amenities: "Onboard Skating, Bowling Center, Infinity Pool",
    investmentRange: "AED 1.5M-6M",
    roi: "10% - 12%",
    riskLevel: "Low",
    status: "Available",
    picturesDriveLink: "https://drive.google.com/drive/folders/example10",
  },
  {
    name: "Danube Sparkle",
    description: "Luxury",
    location: "Dubai, UAE",
    propertyType: "Apartments",
    size: "484-1696",
    bedrooms: "Studio - 3BR",
    bathrooms: "Studio - 3BR",
    amenities: "Infinity Pool, Jacuzzi, Aquatic Gym",
    investmentRange: "AED 500,000- 23.5M",
    roi: "8% - 10%",
    riskLevel: "Moderate",
    status: "Available",
    picturesDriveLink: "https://drive.google.com/drive/folders/example11",
  },
  {
    name: "Danube Azizi",
    description: "Luxury",
    location: "Dubai, UAE",
    propertyType: "Apartments and Commercial",
    size: "450-1650(Apt)",
    bedrooms: "Studio - 3BR",
    bathrooms: "Studio - 3BR",
    amenities: "Business Cafe, Indoor Gym, BBQ Area",
    investmentRange: "AED 850,000-2.5M(Apartments)",
    roi: "8% - 10%",
    riskLevel: "Moderate",
    status: "Available",
    picturesDriveLink: "https://drive.google.com/drive/folders/example12",
  },
]

export function PropertyCarousel() {
  const [currentPage, setCurrentPage] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const itemsPerPage = 3 // Always 3 cards per page
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const totalPages = Math.ceil(properties.length / itemsPerPage) // 4 pages
  const maxPage = totalPages - 1 // 0-3
  

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentPage((prev) => (prev >= maxPage ? 0 : prev + 1))
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying, maxPage])

  const scrollToPage = (page: number) => {
    setCurrentPage(page)
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 10000)
  }

  const nextSlide = () => {
    scrollToPage(currentPage >= maxPage ? 0 : currentPage + 1)
  }

  const prevSlide = () => {
    scrollToPage(currentPage <= 0 ? maxPage : currentPage - 1)
  }

  return (
    /* Made section responsive with better mobile padding */
    <section className="py-8 sm:py-12 md:py-16 px-4 bg-gradient-to-br from-background via-background to-muted/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <div className="flex items-center justify-center gap-2 mb-3 sm:mb-4">
            <Building2 className="w-6 sm:w-8 h-6 sm:h-8 text-primary" />
            <span className="text-xs sm:text-sm font-medium text-primary uppercase tracking-wider">
              Premium Investments
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-balance mb-3 sm:mb-4 px-4">
            Luxury Real Estate Investment Opportunities
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground text-pretty max-w-2xl mx-auto px-4">
            Discover high-yield investment properties in Dubai&apos;s most prestigious locations. Each property is carefully
            selected for maximum ROI potential and capital appreciation.
          </p>
        </div>

        <div className="relative">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 sm:mb-6 gap-3 sm:gap-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
                <TrendingUp className="w-3 sm:w-4 h-3 sm:h-4" />
                <span>
                  Page {currentPage + 1} of {totalPages} - Showing {itemsPerPage} properties
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-auto">
              <Button
                variant="outline"
                size="sm"
                onClick={prevSlide}
                disabled={currentPage === 0}
                className="h-8 w-8 sm:h-10 sm:w-10 p-0 bg-transparent"
              >
                <ChevronLeft className="w-3 sm:w-4 h-3 sm:h-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={nextSlide}
                disabled={currentPage >= maxPage}
                className="h-8 w-8 sm:h-10 sm:w-10 p-0"
              >
                <ChevronRight className="w-3 sm:w-4 h-3 sm:h-4" />
              </Button>
            </div>
          </div>

          <div className="overflow-hidden w-full">
            <div
              ref={scrollContainerRef}
              className="flex transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${currentPage * (100 / totalPages)}%)`,
                width: `${totalPages * 100}%`,
              }}
            >
              {Array.from({ length: totalPages }).map((_, pageIndex) => {
                const pageProperties = properties.slice(pageIndex * itemsPerPage, (pageIndex + 1) * itemsPerPage)
                
                return (
                  <div
                    key={pageIndex}
                    className="flex-shrink-0 flex gap-2 sm:gap-3 md:gap-4 px-1"
                    style={{ 
                      width: `${100 / totalPages}%`,
                    }}
                  >
                    {pageProperties.map((property, cardIndex) => (
                      <div
                        key={pageIndex * itemsPerPage + cardIndex}
                        className="flex-1"
                        style={{ 
                          width: `${100 / itemsPerPage}%`,
                        }}
                      >
                        <PropertyCard 
                          property={property} 
                          imageIndex={pageIndex * itemsPerPage + cardIndex} 
                        />
                      </div>
                    ))}
                  </div>
                )
              })}
            </div>
          </div>

          <div className="flex justify-center mt-6 sm:mt-8 gap-1 sm:gap-2">
            {Array.from({ length: totalPages }).map((_, pageIndex) => (
              <button
                key={pageIndex}
                onClick={() => scrollToPage(pageIndex)}
                className={`w-2 h-2 rounded-full transition-all duration-200 ${
                  pageIndex === currentPage
                    ? "bg-primary w-6 sm:w-8"
                    : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="mt-8 sm:mt-10 md:mt-12 text-center">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 md:gap-8 max-w-4xl mx-auto">
            <div className="space-y-1 sm:space-y-2">
              <div className="text-xl sm:text-2xl font-bold text-primary">6-12%</div>
              <div className="text-xs sm:text-sm text-muted-foreground">Annual ROI Range</div>
            </div>
            <div className="space-y-1 sm:space-y-2">
              <div className="text-xl sm:text-2xl font-bold text-primary">AED 850K+</div>
              <div className="text-xs sm:text-sm text-muted-foreground">Starting Investment</div>
            </div>
            <div className="space-y-1 sm:space-y-2">
              <div className="text-xl sm:text-2xl font-bold text-primary">Low-Moderate</div>
              <div className="text-xs sm:text-sm text-muted-foreground">Risk Profile</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
