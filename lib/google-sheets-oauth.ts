import { cookies } from "next/headers"

const CLIENT_ID = process.env.GOOGLE_CLIENT_ID || ""
const CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET || ""
const SPREADSHEET_ID = process.env.GOOGLE_SHEETS_SPREADSHEET_ID || ""
const SHEET_NAME = process.env.GOOGLE_SHEETS_SHEET_NAME || "RSVPs"

// Function to get a valid access token (refreshing if necessary)
async function getAccessToken(): Promise<string | null> {
  const cookieStore = cookies()
  const accessToken = cookieStore.get("google_access_token")?.value
  const refreshToken = cookieStore.get("google_refresh_token")?.value

  // If we have an access token, use it
  if (accessToken) {
    return accessToken
  }

  // If we have a refresh token, try to get a new access token
  if (refreshToken) {
    try {
      const response = await fetch("https://oauth2.googleapis.com/token", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          client_id: CLIENT_ID,
          client_secret: CLIENT_SECRET,
          refresh_token: refreshToken,
          grant_type: "refresh_token",
        }),
      })

      const data = await response.json()

      if (response.ok && data.access_token) {
        // Store the new access token
        cookieStore.set("google_access_token", data.access_token, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          maxAge: data.expires_in,
          path: "/",
        })

        return data.access_token
      }
    } catch (error) {
      console.error("Error refreshing token:", error)
    }
  }

  return null
}

// Function to add a row to the Google Sheet
export async function addRowToSheet(rowData: {
  name: string
  attending: string
  guestCount: string
  dietaryRestrictions: string
  message: string
  couple: string
}): Promise<{ success: boolean; error?: any }> {
  try {
    const accessToken = await getAccessToken()

    if (!accessToken) {
      return {
        success: false,
        error: "No access token available. Please authenticate with Google first.",
      }
    }

    // First, check if the sheet exists and get its properties
    const sheetsResponse = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${SPREADSHEET_ID}?includeGridData=false`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      },
    )

    if (!sheetsResponse.ok) {
      const errorData = await sheetsResponse.json()
      return { success: false, error: errorData }
    }

    const sheetsData = await sheetsResponse.json()

    // Check if our sheet exists
    let sheetId: number | null = null
    let sheetExists = false

    for (const sheet of sheetsData.sheets) {
      if (sheet.properties.title === SHEET_NAME) {
        sheetExists = true
        sheetId = sheet.properties.sheetId
        break
      }
    }

    // If the sheet doesn't exist, create it
    if (!sheetExists) {
      const createSheetResponse = await fetch(
        `https://sheets.googleapis.com/v4/spreadsheets/${SPREADSHEET_ID}:batchUpdate`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            requests: [
              {
                addSheet: {
                  properties: {
                    title: SHEET_NAME,
                  },
                },
              },
            ],
          }),
        },
      )

      if (!createSheetResponse.ok) {
        const errorData = await createSheetResponse.json()
        return { success: false, error: errorData }
      }

      const createSheetData = await createSheetResponse.json()
      sheetId = createSheetData.replies[0].addSheet.properties.sheetId

      // Add headers to the new sheet
      const headers = [
        "Full Name",
        "Will you be attending?",
        "Number of guests",
        "Food Allergies",
        "Message for the couple",
        "Submitted on",
      ]

      const addHeadersResponse = await fetch(
        `https://sheets.googleapis.com/v4/spreadsheets/${SPREADSHEET_ID}/values/${SHEET_NAME}!A1:F1?valueInputOption=RAW`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            values: [headers],
          }),
        },
      )

      if (!addHeadersResponse.ok) {
        const errorData = await addHeadersResponse.json()
        return { success: false, error: errorData }
      }
    }

    // Format the data for the sheet
    const values = [
      [
        rowData.name,
        rowData.attending === "yes" ? "Yes" : "No",
        rowData.attending === "yes" ? rowData.guestCount : "0",
        rowData.dietaryRestrictions,
        rowData.message,
        new Date().toISOString(),
      ],
    ]

    // Append the row to the sheet
    const appendResponse = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${SPREADSHEET_ID}/values/${SHEET_NAME}!A:F:append?valueInputOption=USER_ENTERED`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          values: values,
        }),
      },
    )

    if (!appendResponse.ok) {
      const errorData = await appendResponse.json()
      return { success: false, error: errorData }
    }

    return { success: true }
  } catch (error) {
    console.error("Error adding row to Google Sheet:", error)
    return { success: false, error }
  }
}

// Function to check if user is authenticated with Google
export async function isGoogleAuthenticated(): Promise<boolean> {
  const accessToken = await getAccessToken()
  return accessToken !== null
}

