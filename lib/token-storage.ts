import fs from "fs"
import path from "path"

// Define the token storage file path
const TOKEN_FILE = path.join(process.cwd(), ".tokens.json")

// Define the token structure
interface TokenData {
  access_token: string
  refresh_token: string
  expiry_date: number
}

// Function to save tokens
export async function saveTokens(tokens: TokenData): Promise<void> {
  try {
    // Encrypt or encode the tokens if needed for additional security
    const data = JSON.stringify(tokens)
    fs.writeFileSync(TOKEN_FILE, data)
  } catch (error) {
    console.error("Error saving tokens:", error)
    throw error
  }
}

// Function to load tokens
export async function loadTokens(): Promise<TokenData | null> {
  try {
    if (!fs.existsSync(TOKEN_FILE)) {
      return null
    }

    const data = fs.readFileSync(TOKEN_FILE, "utf8")
    return JSON.parse(data) as TokenData
  } catch (error) {
    console.error("Error loading tokens:", error)
    return null
  }
}

// Function to check if tokens exist and are valid
export async function hasValidTokens(): Promise<boolean> {
  try {
    const tokens = await loadTokens()
    if (!tokens) return false

    // Check if the access token is still valid (not expired)
    return tokens.expiry_date > Date.now()
  } catch (error) {
    return false
  }
}

// Function to refresh the access token using the refresh token
export async function refreshAccessToken(): Promise<boolean> {
  try {
    const tokens = await loadTokens()
    if (!tokens || !tokens.refresh_token) return false

    const response = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        client_id: process.env.GOOGLE_CLIENT_ID || "",
        client_secret: process.env.GOOGLE_CLIENT_SECRET || "",
        refresh_token: tokens.refresh_token,
        grant_type: "refresh_token",
      }),
    })

    const data = await response.json()

    if (!response.ok) {
      console.error("Token refresh failed:", data)
      return false
    }

    // Update the tokens with the new access token and expiry
    await saveTokens({
      access_token: data.access_token,
      refresh_token: tokens.refresh_token, // Keep the existing refresh token
      expiry_date: Date.now() + data.expires_in * 1000,
    })

    return true
  } catch (error) {
    console.error("Error refreshing token:", error)
    return false
  }
}

