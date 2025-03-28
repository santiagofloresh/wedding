import { type NextRequest, NextResponse } from "next/server"

const CLIENT_ID = process.env.GOOGLE_CLIENT_ID || ""
const CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET || ""
const REDIRECT_URI = process.env.GOOGLE_REDIRECT_URI || "https://floresledo.com/api/auth/callback/google"

export async function GET(request: NextRequest) {
  // Get the authorization code from the URL
  const searchParams = request.nextUrl.searchParams
  const code = searchParams.get("code")

  if (!code) {
    return NextResponse.json({ error: "No authorization code provided" }, { status: 400 })
  }

  try {
    console.log("Received authorization code:", code)
    console.log("Exchanging code for tokens...")

    // Exchange the code for tokens
    const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        code,
        client_id: CLIENT_ID,
        client_secret: CLIENT_SECRET,
        redirect_uri: REDIRECT_URI,
        grant_type: "authorization_code",
      }),
    })

    const tokenData = await tokenResponse.json()

    if (!tokenResponse.ok) {
      console.error("Token exchange error:", tokenData)
      return NextResponse.json({ error: "Failed to exchange authorization code for tokens" }, { status: 500 })
    }

    console.log("Successfully obtained tokens")

    // Store tokens by calling our admin API
    const storeResponse = await fetch(new URL("/api/admin/store-token", request.url).toString(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        access_token: tokenData.access_token,
        refresh_token: tokenData.refresh_token || "",
        expiry_date: Date.now() + tokenData.expires_in * 1000,
      }),
    })

    if (!storeResponse.ok) {
      console.error("Failed to store tokens")
      return NextResponse.json({ error: "Failed to store tokens" }, { status: 500 })
    }

    // Redirect back to the admin page with success
    return NextResponse.redirect(new URL("/admin?success=true", request.url))
  } catch (error) {
    console.error("OAuth callback error:", error)
    return NextResponse.json({ error: "Authentication failed" }, { status: 500 })
  }
}

