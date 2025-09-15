"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

const galleryImages = [
  {
    id: 1,
    src: "/northern-lights-aurora-borealis-iceland.jpg",
    alt: "Northern Lights in Iceland",
    category: "Nature",
  },
  {
    id: 2,
    src: "/machu-picchu-ruins.png",
    alt: "Machu Picchu, Peru",
    category: "Culture",
  },
  {
    id: 3,
    src: "/maldives-beach-crystal-clear-water-palm-trees.jpg",
    alt: "Maldives Beach",
    category: "Beach",
  },
  {
    id: 4,
    src: "/japanese-temple-kyoto-cherry-blossoms.jpg",
    alt: "Temple in Kyoto",
    category: "Culture",
  },
  {
    id: 5,
    src: "/african-safari-elephants-sunset-savanna.jpg",
    alt: "African Safari",
    category: "Wildlife",
  },
  {
    id: 6,
    src: "/swiss-alps-mountain-peaks-snow-hiking.jpg",
    alt: "Swiss Alps Hiking",
    category: "Adventure",
  },
  {
    id: 7,
    src: "/santorini-sunset-white-buildings-blue-sea.jpg",
    alt: "Santorini Sunset",
    category: "Culture",
  },
  {
    id: 8,
    src: "/bali-indonesia-rice-terraces-temple-tropical.jpg",
    alt: "Bali Rice Terraces",
    category: "Nature",
  },
]

const categories = ["All", "Nature", "Culture", "Beach", "Wildlife", "Adventure"]

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredImages =
    selectedCategory === "All" ? galleryImages : galleryImages.filter((image) => image.category === selectedCategory)

  return (
    <section id="gallery" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-balance">
            Travel <span className="text-primary">Gallery</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Get inspired by stunning photos from our travelers around the world. Each image tells a story of adventure,
            discovery, and unforgettable moments.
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
                src={image.src || "/santorini-sunset-white-buildings-blue-sea.jpg"}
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
            View More Photos
          </Button>
        </div>
      </div>
    </section>
  )
}
