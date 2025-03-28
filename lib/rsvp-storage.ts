import { get, set, has } from "@vercel/edge-config"

// Key for the list of all RSVP IDs
const RSVP_LIST_KEY = "rsvp_ids"

interface RSVPData {
  id: string
  name: string
  attending: string
  guestCount: string
  dietaryRestrictions: string
  message: string
  couple: string
  submittedAt: string
}

// Generate a unique ID for each RSVP
function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2)
}

// Store an RSVP submission
export async function storeRSVP(
  data: Omit<RSVPData, "id" | "submittedAt">,
): Promise<{ success: boolean; id?: string; error?: any }> {
  try {
    const id = generateId()
    const submittedAt = new Date().toISOString()

    const rsvpData: RSVPData = {
      ...data,
      id,
      submittedAt,
    }

    // Get current list of RSVP IDs or initialize empty array
    let rsvpIds: string[] = []
    try {
      const existingIds = await get(RSVP_LIST_KEY)
      if (existingIds && Array.isArray(existingIds)) {
        rsvpIds = existingIds
      }
    } catch (error) {
      // If the key doesn't exist yet, we'll create it
      console.log("RSVP list not found, creating new list")
    }

    // Add new ID to the list
    rsvpIds.push(id)

    // Store the RSVP data
    await set(`rsvp:${id}`, rsvpData)

    // Update the list of RSVP IDs
    await set(RSVP_LIST_KEY, rsvpIds)

    return { success: true, id }
  } catch (error) {
    console.error("Error storing RSVP:", error)
    return { success: false, error }
  }
}

// Get all RSVP submissions
export async function getAllRSVPs(): Promise<{ success: boolean; data?: RSVPData[]; error?: any }> {
  try {
    // Get all RSVP IDs
    const ids = (await get<string[]>(RSVP_LIST_KEY)) || []

    if (ids.length === 0) {
      return { success: true, data: [] }
    }

    // Get all RSVP data
    const rsvps: RSVPData[] = []

    // Edge Config doesn't support batch operations, so we need to fetch each RSVP individually
    for (const id of ids) {
      try {
        const rsvp = await get<RSVPData>(`rsvp:${id}`)
        if (rsvp) {
          rsvps.push(rsvp)
        }
      } catch (error) {
        console.error(`Error fetching RSVP ${id}:`, error)
        // Continue with other RSVPs even if one fails
      }
    }

    // Sort by submission date (newest first)
    rsvps.sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime())

    return { success: true, data: rsvps }
  } catch (error) {
    console.error("Error getting RSVPs:", error)
    return { success: false, error }
  }
}

// Get a specific RSVP by ID
export async function getRSVPById(id: string): Promise<{ success: boolean; data?: RSVPData; error?: any }> {
  try {
    const rsvp = await get<RSVPData>(`rsvp:${id}`)

    if (!rsvp) {
      return { success: false, error: "RSVP not found" }
    }

    return { success: true, data: rsvp }
  } catch (error) {
    console.error("Error getting RSVP:", error)
    return { success: false, error }
  }
}

// Delete an RSVP by ID
export async function deleteRSVP(id: string): Promise<{ success: boolean; error?: any }> {
  try {
    // Check if the RSVP exists
    const exists = await has(`rsvp:${id}`)
    if (!exists) {
      return { success: false, error: "RSVP not found" }
    }

    // Get current list of RSVP IDs
    const ids = (await get<string[]>(RSVP_LIST_KEY)) || []

    // Remove the ID from the list
    const updatedIds = ids.filter((rsvpId) => rsvpId !== id)

    // Update the list of RSVP IDs
    await set(RSVP_LIST_KEY, updatedIds)

    // Delete the RSVP data by setting it to null
    await set(`rsvp:${id}`, null)

    return { success: true }
  } catch (error) {
    console.error("Error deleting RSVP:", error)
    return { success: false, error }
  }
}

