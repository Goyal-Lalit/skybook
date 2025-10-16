import React from 'react'
import { Link } from 'react-router-dom'

export default function FlightCard({ flight }) {
  return (
    <div className="bg-white rounded-lg shadow p-4 flex justify-between items-center">
      <div>
        <h3 className="font-bold text-lg">{flight.airline} — {flight.flight_no}</h3>
        <p className="text-sm">{flight.from_city} → {flight.to_city} • {new Date(flight.departure).toLocaleString()}</p>
        <p className="text-sm">Seats: {flight.available_seats} • Price: ₹{flight.price}</p>
      </div>
      <div className="flex flex-col gap-2">
        <Link to={`/flights/${flight.id}/book`} className="px-4 py-2 bg-indigo-600 text-white rounded">Book</Link>
      </div>
    </div>
  )
}
