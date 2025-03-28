import { loadTokens, refreshAccessToken, hasValidTokens } from "./token-storage"

// The ID of your spreadsheet
const SPREADSHEET_ID = process.env.GOOGLE_SHEETS_SPREADSHEET_ID || ""

// The name of the sheet within your spreadsheet
const SHEET_NAME = process.env.GOOGLE_SHEETS_SHEET_NAME || "Sheet1"

// Function to get a valid access token
async function getAccessToken(): Promise<string | null> {
  // Check if we have valid tokens
  const isValid = await hasValidTokens()

  if (!isValid) {
    // Try to refresh the token
    const refreshed = await refreshAccessToken()
    if (!refreshed) {
      return null
    }
  }

  // Load the tokens
  const tokens = await loadTokens()
  return tokens?.access_token || null
}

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

