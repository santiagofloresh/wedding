// This file contains client-side functions for the admin dashboard
// These functions call the API endpoints

export async function getAllRSVPs() {
  try {
    const response = await fetch("/api/rsvps")
    return await response.json()
  } catch (error) {
    console.error("Error getting RSVPs:", error)
    return { success: false, error }
  }
}

export async function deleteRSVP(id: string) {
  try {
    const response = await fetch(`/api/rsvps/${id}`, {
      method: "DELETE",
    })
    return await response.json()
  } catch (error) {
    console.error("Error deleting RSVP:", error)
    return { success: false, error }
  }
}

