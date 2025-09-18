"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

const galleryImages = [
  {
    id: 1,
    src: "/masjid-al-haram-tawaf.jpg",
    alt: "Pilgrims performing tawaf at Masjid al-Haram",
    category: "Hajj",
  },
  {
    id: 2,
    src: "/masjid-an-nabawi-evening.jpg",
    alt: "Evening reflections at Masjid an-Nabawi",
    category: "Umrah",
  },
  {
    id: 3,
    src: "/pilgrims-at-muzdalifah.jpg",
    alt: "Pilgrims making dua in Muzdalifah",
    category: "Hajj",
  },
  {
    id: 4,
    src: "/mount-uhud-ziyarah.jpg",
    alt: "Visiting the site of Uhud in Madinah",
    category: "Ziyarat",
  },
  {
    id: 5,
    src: "/safa-marwa-walkway.jpg",
    alt: "Pilgrims walking between Safa and Marwa",
    category: "Umrah",
  },
  {
    id: 6,
    src: "/prophets-mosque-night-prayer.jpg",
    alt: "Late night qiyam inside Masjid an-Nabawi",
    category: "Umrah",
  },
  {
    id: 7,
    src: "/medinah-date-market.jpg",
    alt: "Pilgrims visiting Madinah's date market",
    category: "Community",
  },
  {
    id: 8,
    src: "/hajj-group-orientation.jpg",
    alt: "Pre-departure Hajj seminar with scholars",
    category: "Community",
  },
]

const categories = ["All", "Hajj", "Umrah", "Ziyarat", "Community"]

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredImages =
    selectedCategory === "All" ? galleryImages : galleryImages.filter((image) => image.category === selectedCategory)

  return (
    <section id="gallery" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-balance">
            Pilgrimage <span className="text-primary">Gallery</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Glimpse the moments of devotion, brotherhood, and serenity captured throughout our Hajj, Umrah, and ziyarat
            programmes.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className={selectedCategory === category ? "bg-primary text-primary-foreground" : ""}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredImages.map((image, index) => (
            <div
              key={image.id}
              className={`group relative overflow-hidden rounded-lg cursor-pointer hover:shadow-xl transition-all duration-300 ${
                index % 7 === 0 || index % 7 === 3 ? "md:col-span-2 md:row-span-2" : ""
              }`}
            >
              <img
                src={image.src || "/masjid-al-haram-tawaf.jpg"}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="text-white text-center">
                  <div className="text-lg font-semibold mb-1">{image.alt}</div>
                  <div className="text-sm text-white/80">{image.category}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="text-lg px-8 py-4 bg-transparent">
            View More Pilgrimage Moments
          </Button>
        </div>
      </div>
    </section>
  )
}
