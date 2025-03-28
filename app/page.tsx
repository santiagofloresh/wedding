"use client"

import type React from "react"
import Image from "next/image"
import { MapPin, Clock, Calendar, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { GiftRegistry } from "@/components/gift-registry"
import { CountdownTimer } from "@/components/countdown-timer"
import { RSVPForm } from "@/components/rsvp-form"
import { ImageViewer } from "@/components/image-viewer"
import { useEffect, useState, useRef } from "react"
import { fonts } from "@/lib/fonts"

export default function Home() {
  // State for scroll-triggered animations
  const [scrollY, setScrollY] = useState(0)

  // Ref for the invitation section to scroll to
  const invitationSectionRef = useRef<HTMLElement>(null)

  // Update scroll position for animations
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Function to handle scroll down arrow click
  const handleScrollDown = () => {
    if (invitationSectionRef.current) {
      invitationSectionRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  }

  // Dress code images data
  const dressCodeImages = [
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/e32ec36c-2e31-4f2e-b161-a7bfdd52c98e.jpg-0hlxKdbgmHpV9ORQprU8jBaSF3l6Ei.jpeg",
      alt: "Tropical attire inspiration - couple in beige and white",
    },
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/542348aa-e247-4949-91d0-6a95958c0633.jpg-jN8Cqz04xt2qqNZmU8d2BsWdmihlLz.jpeg",
      alt: "Tropical attire inspiration - colorful dresses and linen suits",
    },
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/23f7bd79-4b4c-4d3f-a127-a89eeb146c39.jpg-OjmkKjDn1fdj51QsPISM47syU8ERZy.jpeg",
      alt: "Tropical attire inspiration - mint green tropical print dress",
    },
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Wedding%20outfits.jpg-d34irNvpfSLanlbpn1YvWpCpdxmfRy.jpeg",
      alt: "Tropical attire inspiration - various tropical wedding outfits",
    },
  ]

  // Celebration details with your specific information
  const celebrationDetails = {
    brideFirstName: "Marisabella",
    brideLastName: "Ledo",
    groomFirstName: "Santiago",
    groomLastName: "Flores",
    date: "May 17, 2025",
    time: "6:00 PM",
    venueName: "Elia Miami",
    venueAddress: "1440 NW N River Dr Suite 195, Miami, FL 33125",
    parkingInfo: "Park in River Landing Garage.",
    venueCoordinates: { lat: 25.7850252, lng: -80.225336 },
    rsvpDeadline: "April 17, 2025",
    rsvpEmails: {
      primary: "santiagofloresh@gmail.com",
      cc: "Marisabella_97@hotmail.com",
    },
  }

  // Function to generate maps URL
  const generateMapsUrl = () => {
    // Direct link to the venue in Google Maps
    return "https://maps.app.goo.gl/baQcCDUH3ANAVsv27"
  }

  // Function to handle map link click
  const handleMapClick = (e: React.MouseEvent) => {
    e.preventDefault()
    window.open(generateMapsUrl(), "_blank")
  }

  return (
    <main className="flex min-h-screen flex-col items-center">
      {/* Hero Section */}
      <section className="relative w-full h-[90vh] md:h-[95vh] flex items-start justify-center pt-[8vh] md:pt-[10vh] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_4097%20%282%29.jpg-g08xcWIlvpcimWChYRvi7p3GhyZXnt.jpeg"
            alt="Santiago and Marisabella at a festival with hot air balloons at sunset"
            fill
            priority
            className="object-cover brightness-75"
            style={{ objectPosition: "center 50%" }}
          />
        </div>

        {/* Add vignette effect - dark shadow around the edges */}
        <div className="absolute inset-0 z-5 bg-gradient-radial from-transparent via-transparent to-black/50"></div>

        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/30 z-10"></div>

        <div className="absolute bottom-40 right-10 w-24 h-24 opacity-10 animate-float-reverse z-5">
          <Image
            src="https://gist.githack.com/santiagofloresh/a77393e84b8777716edb375dd867d8d3/raw/ad19e911d75fa3091148f347be7b5980ff4da0e4/peony-single.svg"
            alt=""
            width={120}
            height={120}
            className="w-full h-full"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-20 text-center px-4 max-w-3xl mx-auto">
          <h1 className={`text-5xl md:text-7xl lg:text-8xl ${fonts.coupleNames} text-white mb-6 animate-fade-in`}>
            {celebrationDetails.brideFirstName} & {celebrationDetails.groomFirstName}
          </h1>
          <p
            className={`text-xl md:text-2xl lg:text-3xl ${fonts.invitation} text-white mb-8 animate-fade-in animation-delay-300`}
          >
            INVITE YOU TO CELEBRATE THEIR SPECIAL DAY
          </p>
          <div className="animate-fade-in animation-delay-600">
            <RSVPForm weddingDetails={celebrationDetails} />
          </div>
        </div>

        {/* Make the arrow clickable to scroll down */}
        <button
          onClick={handleScrollDown}
          className="absolute bottom-8 md:bottom-12 left-1/2 transform -translate-x-1/2 z-20 animate-bounce cursor-pointer focus:outline-none"
          aria-label="Scroll down"
        >
          <ChevronDown className="h-8 w-8 text-white" />
        </button>

        {/* Updated curved bottom edge */}
        <div className="absolute bottom-0 left-0 right-0 h-4 bg-[#faf7f3] rounded-t-[50%] z-10"></div>
      </section>

      {/* Invitation Section with large decorative peony */}
      <section ref={invitationSectionRef} className="w-full bg-[#faf7f3] pt-1.5 pb-5 px-2 relative overflow-hidden">
        {/* Add pattern background */}
        <div className="absolute inset-0 z-0 pattern-peony-light"></div>

        <div className="max-w-3xl mx-auto text-center relative z-10">
          <div
            className="mb-8 transform transition-transform duration-700 animate-float"
            style={{
              transform: `translateY(${Math.min(Math.max(0, scrollY - 300) * 0.05, 20)}px)`,
            }}
          >
            <Image
              src="https://gist.githack.com/santiagofloresh/b12dce901d1ef78da299e1e07a396dbf/raw/d3a11ac6dec51ed76a761645209ee9b18fae6b2e/floral-divider.svg"
              alt="Floral divider"
              width={300}
              height={100}
              className="mx-auto text-[#8a6d5d]"
              style={{
                filter: "invert(45%) sepia(12%) saturate(667%) hue-rotate(346deg) brightness(70%) contrast(89%)",
              }}
            />
          </div>

          <h2
            className={`text-2xl md:text-3xl ${fonts.sectionTitle} mb-6 transition-all duration-700 ease-in-out`}
            style={{
              opacity: Math.min(1, Math.max(0.8, 1 - (scrollY - 400) * 0.002)),
              transform: `translateY(${Math.min(0, (scrollY - 400) * -0.05)}px)`,
            }}
          >
            JOIN US AS WE CELEBRATE OUR LOVE AND COMMITMENT
          </h2>

          <p className="text-[#8a6d5d] mb-16 max-w-xl mx-auto">
            We're thrilled to invite you to share in the joy of our special celebration. Your presence will make our day
            complete.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="flex flex-col items-center transform transition-all duration-500 hover:scale-105">
              <Calendar className="h-8 w-8 text-[#8a6d5d] mb-2" />
              <h3 className="text-lg font-medium text-[#8a6d5d]">Date</h3>
              <p className="text-[#8a6d5d]">{celebrationDetails.date}</p>
            </div>

            <div className="flex flex-col items-center transform transition-all duration-500 hover:scale-105">
              <Clock className="h-8 w-8 text-[#8a6d5d] mb-2" />
              <h3 className="text-lg font-medium text-[#8a6d5d]">Time</h3>
              <p className="text-[#8a6d5d]">{celebrationDetails.time}</p>
            </div>

            <div className="flex flex-col items-center transform transition-all duration-500 hover:scale-105">
              <MapPin className="h-8 w-8 text-[#8a6d5d] mb-2" />
              <h3 className="text-lg font-medium text-[#8a6d5d]">Location</h3>
              <a
                href="#"
                onClick={handleMapClick}
                className="text-[#8a6d5d] text-sm hover:underline cursor-pointer"
                title="Open in Maps"
              >
                {celebrationDetails.venueAddress}
              </a>
              <div className="flex justify-center mb-1">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Untitled%2Bdesign%2B%287%29-EU2Rh1wChmj9H5dko0dq7sAOWjoCnF.png"
                  alt="Elia Restaurant Logo"
                  width={80}
                  height={33}
                  className="h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Countdown Section - Separated with white background */}
      <section className="relative w-full bg-white py-12 px-4 overflow-hidden">
        {/* Add curved top edge to this section */}
        <div className="absolute top-0 left-0 right-0 h-16 bg-[#faf7f3] -translate-y-8"></div>

        <div className="max-w-3xl mx-auto text-center relative z-10">
          <CountdownTimer targetDate={new Date(celebrationDetails.date)} />
        </div>
      </section>

      {/* Dress Code Section - Now placed right after venue */}
      <section className="w-full bg-[#faf7f3] py-16 px-4 border-t border-[#e9e1d8] relative overflow-hidden">
        {/* Add pattern background */}
        <div className="absolute inset-0 z-0 pattern-peony-light"></div>

        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h2 className={`text-2xl md:text-3xl ${fonts.sectionTitle} mb-6`}>DRESS CODE</h2>

          <p className="text-[#8a6d5d] mb-8">
            We invite you to join us in <span className="font-medium">Cocktail Tropical</span> attire. Think elegant
            cocktail wear with a tropical twist!
          </p>

          {/* Replace the grid with the ImageViewer component */}
          <ImageViewer images={dressCodeImages} />

          <p className="text-[#8a6d5d] mb-6">For more inspiration, check out our Pinterest board:</p>

          <Button
            variant="outline"
            className="border-[#8a6d5d] text-[#8a6d5d] hover:bg-[#8a6d5d] hover:text-white transition-colors duration-300"
            onClick={() =>
              window.open(
                "https://www.pinterest.com/marisabellaledo/dress-code/?invite_code=3924f9b9c68a4d009741bb50e9a3288c&sender=606719518458526513",
                "_blank",
              )
            }
          >
            View Pinterest Board
          </Button>
        </div>
      </section>

      {/* Location Section */}
      <section className="relative w-full bg-white py-16 px-4 overflow-hidden">
        <div className="max-w-3xl mx-auto relative z-10">
          <h2 className={`text-2xl md:text-3xl ${fonts.sectionTitle} text-center mb-8`}>VENUE & DIRECTIONS</h2>

          <div className="text-center">
            <div className="flex justify-center mb-2">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Untitled%2Bdesign%2B%287%29-EU2Rh1wChmj9H5dko0dq7sAOWjoCnF.png"
                alt="Elia Restaurant Logo"
                width={120}
                height={50}
                className="h-auto"
              />
            </div>
            <p className="text-[#8a6d5d] mb-1">{celebrationDetails.venueAddress}</p>
            <p className="text-[#8a6d5d] mb-6 font-medium">{celebrationDetails.parkingInfo}</p>
            <Button
              variant="outline"
              className="border-[#8a6d5d] text-[#8a6d5d] bg-white hover:bg-[#8a6d5d] hover:text-white transition-colors duration-300"
              onClick={handleMapClick}
            >
              Get Directions
            </Button>
          </div>

          {/* Elia venue image - replaced with new image */}
          <div className="mt-8 rounded-lg overflow-hidden shadow-lg transform transition-all duration-500 hover:shadow-xl">
            <figure className="relative">
              <Image
                src="/images/elia-terrace.png"
                alt="Elia Miami's outdoor terrace"
                width={1200}
                height={675}
                className="w-full object-cover"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* Gift Registry Section with peony pattern background */}
      <section className="relative w-full bg-[#faf7f3] py-16 px-4 overflow-hidden">
        {/* Peony pattern background */}
        <div className="absolute inset-0 z-0 pattern-peony"></div>

        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h2 className={`text-2xl md:text-3xl ${fonts.sectionTitle} mb-8`}>GIFT REGISTRY</h2>

          <GiftRegistry />
        </div>
        {/* Add curved bottom edge to this section */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-[#faf7f3] rounded-b-[50%] translate-y-8"></div>
      </section>

      {/* RSVP Section - Lighter shade, square top, curved bottom */}
      <section className="relative w-full bg-[#b3a093] py-16 px-4 overflow-hidden">
        {/* No curved top edge - square top as requested */}

        {/* Add peony background decoration */}

        <div className="absolute bottom-0 left-0 w-64 h-64 md:w-96 md:h-96 opacity-10 transform -translate-x-1/4 translate-y-1/4 rotate-180 animate-float-reverse">
          <Image
            src="https://gist.githack.com/santiagofloresh/a77393e84b8777716edb375dd867d8d3/raw/ad19e911d75fa3091148f347be7b5980ff4da0e4/peony-single.svg"
            alt=""
            width={400}
            height={400}
            className="w-full h-full"
            aria-hidden="true"
          />
        </div>

        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h2 className={`text-2xl md:text-3xl ${fonts.sectionTitle} text-white mb-6`}>CONFIRMATION</h2>

          <p className="text-white mb-8">We would love to know if you can join us for our special day</p>

          <RSVPForm weddingDetails={celebrationDetails} buttonVariant="primary" />
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-[#faf7f3] py-8 px-4 text-center relative overflow-hidden">
        <div className="relative z-10">
          <p className="text-[#8a6d5d]">
            {celebrationDetails.brideFirstName} & {celebrationDetails.groomFirstName} | {celebrationDetails.date}
          </p>
        </div>
      </footer>
    </main>
  )
}

