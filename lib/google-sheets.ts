import { GoogleSpreadsheet } from "google-spreadsheet"
import { JWT } from "google-auth-library"

// The ID of your spreadsheet - you can find this in the URL of your spreadsheet
// For example, in https://docs.google.com/spreadsheets/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/edit
// The ID is: 1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms
const SPREADSHEET_ID = process.env.GOOGLE_SHEETS_SPREADSHEET_ID || ""

// The name of the sheet within your spreadsheet
const SHEET_NAME = process.env.GOOGLE_SHEETS_SHEET_NAME || "RSVPs"

// Initialize auth - see https://theoephraim.github.io/node-google-spreadsheet/#/getting-started/authentication
const getServiceAccountAuth = () => {
  const credentials = {
    client_email: process.env.GOOGLE_SHEETS_CLIENT_EMAIL,
    private_key: process.env.GOOGLE_SHEETS_PRIVATE_KEY?.replace(/\\n/g, "\n"),
  }

  return new JWT({
    email: credentials.client_email,
    key: credentials.private_key,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  })
}

export async function addRowToSheet(rowData: {
  name: string
  attending: string
  guestCount: string
  dietaryRestrictions: string
  message: string
  couple: string
}) {
  try {
    // Create a new document
    const doc = new GoogleSpreadsheet(SPREADSHEET_ID)

    // Authenticate
    const auth = getServiceAccountAuth()
    await doc.useServiceAccountAuth(auth)

    // Load the document info and sheets
    await doc.loadInfo()

    // Get the sheet by title
    let sheet = doc.sheetsByTitle[SHEET_NAME]

    // If the sheet doesn't exist, create it with headers
    if (!sheet) {
      sheet = await doc.addSheet({
        title: SHEET_NAME,
        headerValues: [
          "Full Name",
          "Will you be attending?",
          "Number of guests",
          "Food Allergies",
          "Message for the couple",
          "Submitted on",
        ],
      })
    }

    // Format the data for the sheet
    const newRow = {
      "Full Name": rowData.name,
      "Will you be attending?": rowData.attending === "yes" ? "Yes" : "No",
      "Number of guests": rowData.attending === "yes" ? rowData.guestCount : "0",
      "Food Allergies": rowData.dietaryRestrictions,
      "Message for the couple": rowData.message,
      "Submitted on": new Date().toISOString(),
    }

    // Add the row to the sheet
    await sheet.addRow(newRow)

    return { success: true }
  } catch (error) {
    console.error("Error adding row to Google Sheet:", error)
    return { success: false, error }
  }
}

