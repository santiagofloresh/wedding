import type React from "react"
import "./globals.css"
import type { Metadata } from "next"
import { fontVariables } from "@/lib/fonts"

export const metadata: Metadata = {
  title: "Marisabella & Santiago - Wedding Invitation",
  description: "Join us to celebrate our special day",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${fontVariables} font-sans`}>{children}</body>
    </html>
  )
}



import './globals.css'