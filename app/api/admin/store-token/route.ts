import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()

    if (!data.access_token || !data.refresh_token) {
      return NextResponse.json({ error: "Missing token data" }, { status: 400 })
    }

    // Log the tokens (you'll need to manually add these to your Vercel environment variables)
    console.log("=== COPY THESE VALUES TO YOUR VERCEL ENVIRONMENT VARIABLES ===")
    console.log(`GOOGLE_ACCESS_TOKEN=${data.access_token}`)
    console.log(`GOOGLE_REFRESH_TOKEN=${data.refresh_token}`)
    console.log(`GOOGLE_TOKEN_EXPIRY=${data.expiry_date}`)
    console.log("=== END OF TOKENS ===")

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error storing tokens:", error)
    return NextResponse.json({ error: "Failed to store tokens" }, { status: 500 })
  }
}

