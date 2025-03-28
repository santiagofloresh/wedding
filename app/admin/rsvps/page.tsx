"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"

interface RSVP {
  id: string
  name: string
  attending: string
  guestCount: string
  dietaryRestrictions: string
  message: string
  couple: string
  submittedAt: string
}

export default function RSVPsPage() {
  const [rsvps, setRsvps] = useState<RSVP[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchRSVPs()
  }, [])

  async function fetchRSVPs() {
    setLoading(true)
    try {
      const response = await fetch("/api/rsvps")
      const data = await response.json()

      if (data.success) {
        setRsvps(data.data || [])
      } else {
        setError("Failed to load RSVPs")
      }
    } catch (err) {
      setError("An error occurred while fetching RSVPs")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Are you sure you want to delete this RSVP?")) {
      return
    }

    try {
      const response = await fetch(`/api/rsvps/${id}`, {
        method: "DELETE",
      })
      const data = await response.json()

      if (data.success) {
        // Remove the deleted RSVP from the list
        setRsvps(rsvps.filter((rsvp) => rsvp.id !== id))
      } else {
        alert("Failed to delete RSVP")
      }
    } catch (err) {
      alert("An error occurred while deleting the RSVP")
      console.error(err)
    }
  }

  async function handleExport() {
    // Create CSV content
    const headers = ["Name", "Attending", "Guest Count", "Food Allergies", "Message", "Submitted At"]
    const csvContent = [
      headers.join(","),
      ...rsvps.map((rsvp) =>
        [
          `"${rsvp.name.replace(/"/g, '""')}"`,
          rsvp.attending === "yes" ? "Yes" : "No",
          rsvp.attending === "yes" ? rsvp.guestCount : "0",
          `"${rsvp.dietaryRestrictions.replace(/"/g, '""')}"`,
          `"${rsvp.message.replace(/"/g, '""')}"`,
          new Date(rsvp.submittedAt).toLocaleString(),
        ].join(","),
      ),
    ].join("\n")

    // Create a download link
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.setAttribute("href", url)
    link.setAttribute("download", `wedding-rsvps-${new Date().toISOString().split("T")[0]}.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="max-w-6xl mx-auto p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">Wedding RSVPs</h1>
        <div className="space-x-4">
          <Button onClick={fetchRSVPs} disabled={loading}>
            {loading ? "Loading..." : "Refresh"}
          </Button>
          <Button onClick={handleExport} disabled={loading || rsvps.length === 0}>
            Export to CSV
          </Button>
        </div>
      </div>

      {error && <div className="mb-4 p-4 bg-red-50 text-red-700 rounded-md">{error}</div>}

      {loading ? (
        <div className="text-center py-8">Loading RSVPs...</div>
      ) : rsvps.length === 0 ? (
        <div className="text-center py-8 bg-gray-50 rounded-lg">
          <p className="text-gray-500">No RSVPs submitted yet.</p>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Attending
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Guests
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Food Allergies
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Submitted
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {rsvps.map((rsvp) => (
                <tr key={rsvp.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-medium text-gray-900">{rsvp.name}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        rsvp.attending === "yes" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                      }`}
                    >
                      {rsvp.attending === "yes" ? "Yes" : "No"}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">{rsvp.attending === "yes" ? rsvp.guestCount : "0"}</td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900 max-w-xs truncate">{rsvp.dietaryRestrictions || "None"}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(rsvp.submittedAt).toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button onClick={() => handleDelete(rsvp.id)} className="text-red-600 hover:text-red-900">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

