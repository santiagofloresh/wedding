import { NextResponse } from "next/server"
import { getAllRSVPs } from "@/lib/rsvp-storage"

export async function GET() {
  try {
    const result = await getAllRSVPs()

    if (!result.success) {
      return NextResponse.json({ success: false, error: result.error }, { status: 500 })
    }

    return NextResponse.json({ success: true, data: result.data })
  } catch (error) {
    console.error("Error in GET /api/rsvps:", error)
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 })
  }
}

