import { type NextRequest, NextResponse } from "next/server"

const CLIENT_ID = process.env.GOOGLE_CLIENT_ID || ""
const CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET || ""
const REDIRECT_URI = process.env.GOOGLE_REDIRECT_URI || "https://your-vercel-domain.vercel.app/api/auth/callback/google"

// Step 1: Redirect to Google's OAuth page
export async function GET(request: NextRequest) {
  const scope = encodeURIComponent("https://www.googleapis.com/auth/spreadsheets")
  const redirectUrl = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${CLIENT_ID}&redirect_uri=${encodeURIComponent(REDIRECT_URI)}&response_type=code&scope=${scope}&access_type=offline&prompt=consent`

  return NextResponse.redirect(redirectUrl)
}

