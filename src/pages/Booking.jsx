import React, { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { supabase } from "../supabaseClient"

export default function Booking() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [flight, setFlight] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [upi, setUpi] = useState("")

  // Passengers state (array of objects)
  const [passengers, setPassengers] = useState([
    { name: "", age: "", contact: "", email: "" },
  ])

  useEffect(() => {
    async function fetchFlight() {
      const { data, error } = await supabase
        .from("flights")
        .select("*")
        .eq("id", id)
        .single()
      if (error) setError(error.message)
      else setFlight(data)
      setLoading(false)
    }
    fetchFlight()
  }, [id])

  // Add new passenger row
  const addPassenger = () => {
    setPassengers([...passengers, { name: "", age: "", contact: "", email: "" }])
  }

  // Update passenger field
  const handlePassengerChange = (index, field, value) => {
    const updated = [...passengers]
    updated[index][field] = value
    setPassengers(updated)
  }

  async function handleBook(e) {
    e.preventDefault()
    if (!upi) return setError("Enter UPI ID")

    const { data: sessionData } = await supabase.auth.getSession()
    const user_id = sessionData?.session?.user?.id

    if (!user_id) return setError("User not logged in")

    // Check if all passenger details are filled
    for (let p of passengers) {
      if (!p.name || !p.age || !p.contact || !p.email) {
        return setError("Please fill all passenger details")
      }
    }

    // Create booking
    const { error } = await supabase.from("bookings").insert([
      {
        user_id,
        flight_id: flight.id,
        passengers, // save passengers array
        status: "booked",
        created_at: new Date().toISOString(),
      },
    ])

    if (error) return setError(error.message)
    navigate(`/ticket/${flight.id}`)
  }

  if (loading) return <div>Loading...</div>
  if (error) return <div className="text-red-600">{error}</div>
  if (!flight) return <div>Flight not found</div>

  return (
    <div className="max-w-lg mx-auto mt-10 bg-white shadow-xl rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="bg-indigo-600 text-white p-5">
        <h2 className="text-2xl font-bold">
          {flight.airline} <span className="text-sm opacity-80">({flight.flight_no})</span>
        </h2>
        <p className="text-sm mt-1">Booking Confirmation</p>
      </div>

      {/* Flight Details */}
      <div className="p-6 space-y-4">
        <div className="flex justify-between">
          <span className="text-gray-500">Route</span>
          <span className="font-semibold">
            {flight.from_city} → {flight.to_city}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Departure</span>
          <span className="font-semibold">
            {new Date(flight.departure).toLocaleString()}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Seats Available</span>
          <span className="font-semibold">{flight.available_seats}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Price</span>
          <span className="font-bold text-green-600">₹{flight.price}</span>
        </div>
      </div>

      {/* Payment & Passenger Form */}
      <form onSubmit={handleBook} className="p-6 border-t space-y-4">
        {error && (
          <div className="bg-red-100 text-red-700 p-2 rounded text-sm">
            {error}
          </div>
        )}

        {/* Passenger Details */}
        <h3 className="text-lg font-semibold">Passenger Details</h3>
        {passengers.map((p, index) => (
          <div
            key={index}
            className="p-4 mb-3 border rounded-lg bg-gray-50 space-y-2"
          >
            <input
              type="text"
              placeholder="Full Name"
              value={p.name}
              onChange={(e) => handlePassengerChange(index, "name", e.target.value)}
              className="w-full p-2 border rounded"
            />
            <input
              type="number"
              placeholder="Age"
              value={p.age}
              onChange={(e) => handlePassengerChange(index, "age", e.target.value)}
              className="w-full p-2 border rounded"
            />
            <input
              type="text"
              placeholder="Contact Number"
              value={p.contact}
              onChange={(e) => handlePassengerChange(index, "contact", e.target.value)}
              className="w-full p-2 border rounded"
            />
            <input
              type="email"
              placeholder="Email ID"
              value={p.email}
              onChange={(e) => handlePassengerChange(index, "email", e.target.value)}
              className="w-full p-2 border rounded"
            />
          </div>
        ))}

        <button
          type="button"
          onClick={addPassenger}
          className="w-full py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          + Add Another Passenger
        </button>

        {/* Payment */}
        <input
          type="text"
          placeholder="Enter UPI ID (e.g. user@upi)"
          value={upi}
          onChange={(e) => setUpi(e.target.value)}
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
        />
        <button className="w-full py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition">
          Pay & Book
        </button>
      </form>
    </div>
  )
}
