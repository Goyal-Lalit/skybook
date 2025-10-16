import React, { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { supabase } from "../supabaseClient"

export default function EditFlight() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [flight, setFlight] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchFlight()
  }, [id])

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

  async function handleSave(e) {
    e.preventDefault()
    const { error } = await supabase
      .from("flights")
      .update({
        airline: flight.airline,
        flight_no: flight.flight_no,
        from_city: flight.from_city,
        to_city: flight.to_city,
        departure: flight.departure,
        available_seats: flight.available_seats,
        price: flight.price,
      })
      .eq("id", id)

    if (error) {
      alert("Update failed: " + error.message)
    } else {
      alert("Flight updated successfully ✅")
      navigate("/admin") // go back to dashboard
    }
  }

  if (loading) return <div className="p-6">Loading flight...</div>
  if (error) return <div className="p-6 text-red-600">{error}</div>
  if (!flight) return <div className="p-6">Flight not found</div>

  return (
    <div className="max-w-lg mx-auto bg-white p-6 rounded shadow space-y-4 mt-10">
      <h2 className="text-xl font-bold">Edit Flight</h2>
      <form onSubmit={handleSave} className="space-y-3">
        <input
          className="w-full p-2 border rounded"
          value={flight.airline}
          onChange={(e) => setFlight({ ...flight, airline: e.target.value })}
          placeholder="Airline"
        />
        <input
          className="w-full p-2 border rounded"
          value={flight.flight_no}
          onChange={(e) => setFlight({ ...flight, flight_no: e.target.value })}
          placeholder="Flight No"
        />
        <input
          className="w-full p-2 border rounded"
          value={flight.from_city}
          onChange={(e) => setFlight({ ...flight, from_city: e.target.value })}
          placeholder="From City"
        />
        <input
          className="w-full p-2 border rounded"
          value={flight.to_city}
          onChange={(e) => setFlight({ ...flight, to_city: e.target.value })}
          placeholder="To City"
        />
        <input
          type="datetime-local"
          className="w-full p-2 border rounded"
          value={flight.departure?.slice(0, 16)} // format for input
          onChange={(e) => setFlight({ ...flight, departure: e.target.value })}
        />
        <input
          type="number"
          className="w-full p-2 border rounded"
          value={flight.available_seats}
          onChange={(e) =>
            setFlight({ ...flight, available_seats: e.target.value })
          }
          placeholder="Available Seats"
        />
        <input
          type="number"
          className="w-full p-2 border rounded"
          value={flight.price}
          onChange={(e) => setFlight({ ...flight, price: e.target.value })}
          placeholder="Price"
        />
        <button className="w-full py-2 bg-green-600 text-white rounded hover:bg-green-700">
          Save Changes
        </button>
      </form>
    </div>
  )
}
