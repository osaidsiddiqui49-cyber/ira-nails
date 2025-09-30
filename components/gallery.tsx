"use client"

import { useState } from "react"

const galleryImages = [
  {
    id: 1,
    src: "https://images.pexels.com/photos/24653480/pexels-photo-24653480.jpeg",
    alt: "Beautician mixing nail polish in a modern nail studio",
  },
  {
    id: 2,
    src: "https://images.pexels.com/photos/10828767/pexels-photo-10828767.jpeg",
    alt: "Hand with chic manicure and gold rings on denim",
  },
  {
    id: 3,
    src: "https://images.pexels.com/photos/10420563/pexels-photo-10420563.jpeg",
    alt: "Long blue acrylic manicure with silver rings",
  },
  {
    id: 4,
    src: "https://images.pexels.com/photos/10792977/pexels-photo-10792977.jpeg",
    alt: "Elegant hand with diamond flower ring and fresh manicure",
  },
  {
    id: 5,
    src: "https://images.pexels.com/photos/6045539/pexels-photo-6045539.jpeg",
    alt: "Applying acrylic nails at the salon",
  },
  {
    id: 6,
    src: "https://images.pexels.com/photos/24653480/pexels-photo-24653480.jpeg",
    alt: "Mixing polish for a manicure service",
  },
]

export function Gallery() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  return (
    <section id="gallery" className="py-24 px-6 bg-muted/30">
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
                src={image.src}
                alt={image.alt}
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
