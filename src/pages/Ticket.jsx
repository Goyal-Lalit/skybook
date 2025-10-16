import React, { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { supabase } from "../supabaseClient"

export default function Ticket() {
  const { id } = useParams()
  const [bookings, setBookings] = useState([])
  const [flight, setFlight] = useState(null)
  const [loading, setLoading] = useState(true)
  const [expired, setExpired] = useState(false)

  useEffect(() => {
    async function fetchData() {
      const { data: sessionData } = await supabase.auth.getSession()
      const user_id = sessionData?.session?.user?.id
      if (!user_id) return

      // fetch multiple bookings for this flight
      const { data: bookingsData, error } = await supabase
        .from("bookings")
        .select("*")
        .eq("user_id", user_id)
        .eq("flight_id", id)

      if (error) {
        console.error("Bookings fetch error:", error.message)
      }

      // ✅ only keep bookings with valid passengers
      const validBookings = (bookingsData || []).filter(
        (b) => Array.isArray(b.passengers) && b.passengers.length > 0
      )

      setBookings(validBookings)

      if (validBookings.length > 0) {
        const { data: flightData } = await supabase
          .from("flights")
          .select("*")
          .eq("id", id)
          .single()

        setFlight(flightData)

        if (new Date(flightData.departure) < new Date()) {
          setExpired(true)
        }
      }

      setLoading(false)
    }
    fetchData()
  }, [id])

  if (loading) return <div>Loading tickets...</div>
  if (!bookings.length || !flight) return <div>No tickets found</div>

  return (
    <div className="max-w-3xl mx-auto mt-10 space-y-8">
      {bookings.map((b) => (
        <div
          key={b.id}
          className="bg-white rounded-2xl shadow-xl overflow-hidden"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6">
            <h2 className="text-2xl font-bold">Boarding Pass</h2>
            <p className="opacity-80 text-sm">Your Flight Ticket</p>
          </div>

          {/* Flight Info */}
          <div className="p-6 space-y-4">
            {expired && (
              <div className="bg-red-100 text-red-700 px-4 py-2 rounded text-sm font-semibold">
                ⚠ This flight has already departed
              </div>
            )}

            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500 text-sm">Airline</p>
                <p className="font-bold">{flight.airline}</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm">Flight No</p>
                <p className="font-semibold">{flight.flight_no}</p>
              </div>
            </div>

            <div className="flex justify-between items-center mt-4">
              <div>
                <p className="text-2xl font-bold">{flight.from_city}</p>
                <p className="text-gray-500 text-sm">Departure</p>
              </div>
              <div className="text-indigo-600 font-bold text-lg">✈</div>
              <div>
                <p className="text-2xl font-bold">{flight.to_city}</p>
                <p className="text-gray-500 text-sm">Arrival</p>
              </div>
            </div>

            <div className="mt-4">
              <p className="text-gray-500 text-sm">Departure Time</p>
              <p className="font-semibold">
                {new Date(flight.departure).toLocaleString()}
              </p>
            </div>

            <div className="mt-4">
              <p className="text-gray-500 text-sm">Status</p>
              <span
                className={`px-3 py-1 text-sm font-semibold rounded-full ${
                  b.status === "booked"
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {b.status}
              </span>
            </div>

            {/* ✅ Passenger Details */}
            <div className="mt-6">
              <p className="text-gray-500 text-sm mb-2">Passengers</p>
              <div className="space-y-2">
                {b.passengers.map((p, idx) => (
                  <div
                    key={idx}
                    className="p-3 border rounded-lg flex justify-between"
                  >
                    <span className="font-semibold">{p.name}</span>
                    <span className="text-sm text-gray-600">
                      Age: {p.age} | {p.email} | {p.contact}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer with barcode placeholder */}
          <div className="bg-gray-100 p-6 flex flex-col items-center">
            <div className="w-40 h-12 bg-gray-400 rounded mb-2"></div>
            <p className="text-xs text-gray-500">Scan at boarding gate</p>
          </div>
        </div>
      ))}
    </div>
  )
}
