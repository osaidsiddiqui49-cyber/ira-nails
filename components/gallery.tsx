"use client"

import { useState } from "react"

const galleryImages = [
  { id: 1, query: "pink+acrylic+nails+glitter+design" },
  { id: 2, query: "black+matte+acrylic+nails+elegant" },
  { id: 3, query: "pink+and+black+nail+art+design" },
  { id: 4, query: "luxury+acrylic+nails+with+gems" },
  { id: 5, query: "french+tip+acrylic+nails+modern" },
  { id: 6, query: "ombre+pink+acrylic+nails" },
  { id: 7, query: "stiletto+acrylic+nails+glamorous" },
  { id: 8, query: "coffin+shape+acrylic+nails" },
  { id: 9, query: "chrome+pink+acrylic+nails" },
]

export function Gallery() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  return (
    <section className="py-24 px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-6xl font-bold text-foreground mb-4 text-balance">Our Work</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our portfolio of stunning nail designs and transformations
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image) => (
            <div
              key={image.id}
              className="relative aspect-square overflow-hidden rounded-2xl cursor-pointer group"
              onMouseEnter={() => setHoveredId(image.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <img
                src={`/.jpg?height=600&width=600&query=${image.query}`}
                alt={`Nail design ${image.id}`}
                className={`w-full h-full object-cover transition-transform duration-500 ${
                  hoveredId === image.id ? "scale-110" : "scale-100"
                }`}
              />
              <div
                className={`absolute inset-0 bg-gradient-to-t from-black/60 to-transparent transition-opacity duration-300 ${
                  hoveredId === image.id ? "opacity-100" : "opacity-0"
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
