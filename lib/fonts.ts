import { Inter, Playfair_Display, Yellowtail, Lato, Monsieur_La_Doulaise, Sacramento, Raleway } from "next/font/google"

/**
 * Primary sans-serif font used for general text
 */
export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

/**
 * Serif font used for headings and section titles
 */
export const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
})

/**
 * Script font used for the couple's names in the hero section (previous)
 */
export const yellowtail = Yellowtail({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-yellowtail",
  display: "swap",
})

/**
 * Clean sans-serif font used for the invitation subtitle (previous)
 */
export const lato = Lato({
  weight: ["300", "400", "700"],
  subsets: ["latin"],
  variable: "--font-lato",
  display: "swap",
})

/**
 * Decorative script font (alternative to Yellowtail)
 */
export const monsieurLaDoulaise = Monsieur_La_Doulaise({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-monsieur",
  display: "swap",
})

/**
 * Elegant script font for couple's names
 */
export const sacramento = Sacramento({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-sacramento",
  display: "swap",
})

/**
 * Clean, modern sans-serif font for invitation text
 */
export const raleway = Raleway({
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-raleway",
  display: "swap",
})

/**
 * Font variables combined for use in layout
 */
export const fontVariables = `${inter.variable} ${playfair.variable} ${yellowtail.variable} ${lato.variable} ${monsieurLaDoulaise.variable} ${sacramento.variable} ${raleway.variable}`

/**
 * Font mapping for semantic usage throughout the application
 */
export const fonts = {
  // Primary fonts
  base: "font-sans",
  heading: "font-serif",

  // Special usage fonts
  coupleNames: "font-sacramento", // Updated to Sacramento
  invitation: "font-raleway tracking-wider font-light", // Updated to Raleway
  handwritten: "font-monsieur",

  // Specific element styles
  sectionTitle: "font-serif text-[#8a6d5d]",
  pageTitle: "font-sacramento text-white", // Updated to Sacramento
  subtitle: "font-raleway tracking-wider font-light text-white", // Updated to Raleway
}

