"use client"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function AdminPage() {
  return (
    <div className="max-w-md mx-auto p-8">
      <h1 className="text-2xl font-bold mb-6">Wedding Admin</h1>

      <div className="bg-white p-6 rounded-lg shadow-md mb-6">
        <h2 className="text-xl mb-4">RSVP Management</h2>
        <p className="mb-4">View and manage all your wedding RSVPs.</p>
        <Link href="/admin/rsvps">
          <Button className="w-full">View RSVPs</Button>
        </Link>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl mb-4">About This Dashboard</h2>
        <p className="text-sm text-gray-600">
          This admin dashboard allows you to manage your wedding RSVPs. All submissions are stored securely in Vercel
          Edge Config and can be exported to CSV at any time.
        </p>
      </div>
    </div>
  )
}

