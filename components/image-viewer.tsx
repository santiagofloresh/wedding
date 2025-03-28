"use client"

import { useState } from "react"
import Image from "next/image"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { X } from "lucide-react"

interface ImageViewerProps {
  images: {
    src: string
    alt: string
  }[]
}

export function ImageViewer({ images }: ImageViewerProps) {
  const [open, setOpen] = useState(false)
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const openImage = (index: number) => {
    setSelectedImage(index)
    setOpen(true)
  }

  const closeImage = () => {
    setOpen(false)
    setTimeout(() => setSelectedImage(null), 300) // Clear selection after animation
  }

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {images.map((image, index) => (
          <div
            key={index}
            className="aspect-square rounded-lg overflow-hidden transform transition-all duration-500 hover:scale-105 hover:shadow-lg cursor-pointer"
            onClick={() => openImage(index)}
          >
            <Image
              src={image.src || "/placeholder.svg"}
              alt={image.alt}
              width={300}
              height={300}
              className="object-cover h-full w-full hover:scale-105 transition-transform"
            />
          </div>
        ))}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden bg-transparent border-none shadow-none">
          {selectedImage !== null && (
            <div className="relative">
              <button
                onClick={closeImage}
                className="absolute top-2 right-2 z-50 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
                aria-label="Close image"
              >
                <X className="h-6 w-6" />
              </button>
              <div className="relative w-full max-h-[80vh] flex items-center justify-center">
                <Image
                  src={images[selectedImage].src || "/placeholder.svg"}
                  alt={images[selectedImage].alt}
                  width={800}
                  height={800}
                  className="object-contain max-h-[80vh] rounded-lg"
                />
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}

