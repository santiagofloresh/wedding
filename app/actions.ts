"use server"

import { storeRSVP } from "@/lib/rsvp-storage"

interface FormData {
  name: string
  attending: string
  guestCount: string
  dietaryRestrictions: string
  message: string
  couple: string
}

export async function submitRSVP(formData: FormData): Promise<{ success: boolean; message: string }> {
  try {
    // Store the RSVP in Edge Config
    const result = await storeRSVP(formData)

    if (!result.success) {
      console.error("RSVP storage error:", result.error)
      return {
        success: false,
        message: "Your RSVP could not be submitted. Please try again later.",
      }
    }

    return {
      success: true,
      message: "Thank you for your response. We look forward to celebrating with you!",
    }
  } catch (error) {
    console.error("Server submission error:", error)
    return {
      success: false,
      message: "Your RSVP could not be submitted. Please try again later.",
    }
  }
}

