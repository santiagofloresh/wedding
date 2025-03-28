// The ID of your spreadsheet
const SPREADSHEET_ID = process.env.GOOGLE_SHEETS_SPREADSHEET_ID || ""

// The name of the sheet within your spreadsheet
const SHEET_NAME = process.env.GOOGLE_SHEETS_SHEET_NAME || "Sheet1"

// Function to get the access token from environment variables
function getAccessToken(): string | null {
  return process.env.GOOGLE_ACCESS_TOKEN || null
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
    const accessToken = getAccessToken()

    if (!accessToken) {
      return {
        success: false,
        error: "No access token available. Please set the GOOGLE_ACCESS_TOKEN environment variable.",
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

