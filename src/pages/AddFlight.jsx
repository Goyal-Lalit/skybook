import React, { useState } from 'react'
import { supabase } from '../supabaseClient'
import { useNavigate } from 'react-router-dom'

export default function AddFlight() {
  const [airline, setAirline] = useState('')
  const [flightNo, setFlightNo] = useState('')
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [departure, setDeparture] = useState('')
  const [availableSeats, setAvailableSeats] = useState(100)
  const [price, setPrice] = useState(0)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    if (!airline || !flightNo || !from || !to || !departure) {
      return setError('All fields required')
    }

    const { error } = await supabase.from('flights').insert([
      {  airline, flight_no: flightNo, from_city: from, to_city: to, departure, available_seats: availableSeats, price }
    ])

    if (error) return setError(error.message)
    navigate('/admin')
  }

  return (
    <div className="max-w-lg mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Add New Flight</h2>
      {error && <div className="text-red-600">{error}</div>}
      <form onSubmit={handleSubmit} className="space-y-3">
        <input className="w-full p-2 border rounded" placeholder="Airline" value={airline} onChange={e => setAirline(e.target.value)} />
        <input className="w-full p-2 border rounded" placeholder="Flight No" value={flightNo} onChange={e => setFlightNo(e.target.value)} />
        <input className="w-full p-2 border rounded" placeholder="From" value={from} onChange={e => setFrom(e.target.value)} />
        <input className="w-full p-2 border rounded" placeholder="To" value={to} onChange={e => setTo(e.target.value)} />
        <input type="datetime-local" className="w-full p-2 border rounded" value={departure} onChange={e => setDeparture(e.target.value)} />
        <input type="number" className="w-full p-2 border rounded" placeholder="Available Seats" value={availableSeats} onChange={e => setAvailableSeats(e.target.value)} />
        <input type="number" className="w-full p-2 border rounded" placeholder="Price" value={price} onChange={e => setPrice(e.target.value)} />
        <button className="w-full py-2 bg-indigo-600 text-white rounded">Add Flight</button>
      </form>
    </div>
  )
}
