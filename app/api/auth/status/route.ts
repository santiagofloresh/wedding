import { type NextRequest, NextResponse } from "next/server"
import { hasValidTokens } from "@/lib/kv-storage"

export async function GET(request: NextRequest) {
  const authenticated = await hasValidTokens()

  return NextResponse.json({ authenticated })
}

