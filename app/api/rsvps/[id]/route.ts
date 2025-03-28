import { type NextRequest, NextResponse } from "next/server"
import { getRSVPById, deleteRSVP } from "@/lib/rsvp-storage"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = params.id
    const result = await getRSVPById(id)

    if (!result.success) {
      return NextResponse.json({ success: false, error: result.error }, { status: 404 })
    }

    return NextResponse.json({ success: true, data: result.data })
  } catch (error) {
    console.error(`Error in GET /api/rsvps/${params.id}:`, error)
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = params.id
    const result = await deleteRSVP(id)

    if (!result.success) {
      return NextResponse.json({ success: false, error: result.error }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error(`Error in DELETE /api/rsvps/${params.id}:`, error)
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 })
  }
}

