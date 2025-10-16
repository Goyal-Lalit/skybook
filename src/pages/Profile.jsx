import React, { useEffect, useState } from "react"
import { supabase } from "../supabaseClient"
import { useNavigate, Link } from "react-router-dom"
import Ticket from "./Ticket"

export default function Profile() {
  const [profile, setProfile] = useState(null)
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    fetchProfileAndBookings()
  }, [])

  // Fetch profile + bookings
  async function fetchProfileAndBookings() {
    setLoading(true)

    const { data: sessionData } = await supabase.auth.getSession()
    const user_id = sessionData?.session?.user?.id
    if (!user_id) return

    // Fetch profile
    const { data: profileData } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user_id)
      .single()

    if (profileData) {
      setProfile(profileData)
      localStorage.setItem("profile", JSON.stringify(profileData))
    }

    // Fetch bookings
    const { data: bookingData } = await supabase
      .from("bookings")
      .select(
        `
        id,
        status,
        created_at,
        flights ( id, airline, flight_no, from_city, to_city, departure )
      `
      )
      .eq("user_id", user_id)

    setBookings(bookingData || [])
    setLoading(false)
  }

  // Cancel booking
  async function handleCancel(bookingId) {
    const { error } = await supabase
      .from("bookings")
      .update({ status: "cancelled" })
      .eq("id", bookingId)

    if (error) {
      console.error("Cancel failed:", error.message)
      alert("Failed to cancel booking")
    } else {
      setBookings((prev) =>
        prev.map((b) =>
          b.id === bookingId ? { ...b, status: "cancelled" } : b
        )
      )
    }
  }

  // Logout
  async function handleLogout() {
    await supabase.auth.signOut()
    localStorage.removeItem("profile")
    navigate("/login")
  }

  if (loading) return <div>Loading...</div>
  if (!profile) return <div>No profile found</div>

  return (
    <div className="max-w-5xl mx-auto bg-gray-50 min-h-screen p-6 space-y-8">
      {/* Profile Header */}
      <div className="bg-white rounded-xl shadow p-6 text-center">
        <img
          src={`https://ui-avatars.com/api/?name=${profile.name}&background=random`}
          alt="profile"
          className="w-20 h-20 rounded-full mx-auto mb-3"
        />
        <h2 className="text-xl font-bold">{profile.name}</h2>
        <p className="text-gray-600">{profile.role}</p>
      </div>

      {/* Booked Flights */}
      <div className="bg-white rounded-xl shadow p-6">
        <h3 className="text-lg font-semibold mb-4 text-center">
          My Booked Flights
        </h3>
        {bookings.length === 0 ? (
          <p className="text-gray-500 text-center">No booked flights yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border rounded">
              <thead className="bg-gray-100 text-gray-700 text-sm uppercase">
                <tr>
                  <th className="p-2 border text-left">Flight</th>
                  <th className="p-2 border text-left">Route</th>
                  <th className="p-2 border text-left">Departure</th>
                  <th className="p-2 border text-left">Status</th>
                  <th className="p-2 border text-left">Action</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((b) => (
                  <tr key={b.id} className="hover:bg-gray-50">
                    <td className="p-2 border font-medium">
                      {b.flights?.airline} ({b.flights?.flight_no})
                    </td>
                    <td className="p-2 border">
                      {b.flights?.from_city} → {b.flights?.to_city}
                    </td>
                    <td className="p-2 border text-sm text-gray-600">
                      {new Date(b.flights?.departure).toLocaleString()}
                    </td>
                    <td className="p-2 border">
                      <span
                        className={`px-2 py-1 text-xs font-semibold rounded-full ${
                          b.status === "booked"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {b.status}
                      </span>
                    </td>
                    <td className="p-2 border flex gap-2">
                      {b.status === "booked" ? (
                        <>
                          <Link
                            to={`/ticket/${b.flights?.id}`}
                            className="px-3 py-1 bg-blue-600 text-white rounded text-xs hover:bg-blue-700 transition"
                          >
                            Show Ticket
                          </Link>
                          <button
                            onClick={() => handleCancel(b.id)}
                            className="px-3 py-1 bg-red-600 text-white rounded text-xs hover:bg-red-700 transition"
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <span className="text-gray-400 text-xs">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
