import React, { useEffect, useState } from "react"
import { supabase } from "../supabaseClient"
import { Link, useNavigate } from "react-router-dom"

export default function AdminDashboard() {
  const [flights, setFlights] = useState([])
  const [users, setUsers] = useState([])
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [expanded, setExpanded] = useState(null) // for expanding passenger details
  const navigate = useNavigate()

  useEffect(() => {
    fetchData()
  }, [])

  async function fetchData() {
    setLoading(true)

    const { data: flightsData } = await supabase
      .from("flights")
      .select("*")
      .order("departure", { ascending: true })

    const { data: usersData } = await supabase.from("profiles").select("*")

    const { data: bookingsData } = await supabase
      .from("bookings")
      .select(`
        id,
        status,
        created_at,
        passengers,
        profiles ( name, email ),
        flights ( airline, flight_no )
      `)

    setFlights(flightsData || [])
    setUsers(usersData || [])
    setBookings(bookingsData || [])
    setLoading(false)
  }

  // Delete Flight
  async function handleDeleteFlight(id) {
    if (!window.confirm("Are you sure you want to delete this flight?")) return
    const { error } = await supabase.from("flights").delete().eq("id", id)
    if (error) {
      alert("Failed to delete flight")
    } else {
      setFlights(flights.filter((f) => f.id !== id))
    }
  }

  // Delete User
  async function handleDeleteUser(id) {
    if (!window.confirm("Are you sure you want to delete this user?")) return
    const { error } = await supabase.from("profiles").delete().eq("id", id)
    if (error) {
      alert("Failed to delete user")
    } else {
      setUsers(users.filter((u) => u.id !== id))
    }
  }

  if (loading) return <div className="p-6">Loading Dashboard...</div>

  return (
    <div className="p-6 space-y-8">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-indigo-600">
          <h2 className="text-lg font-semibold text-gray-600">Total Flights</h2>
          <p className="text-3xl font-bold text-indigo-700">{flights.length}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-green-600">
          <h2 className="text-lg font-semibold text-gray-600">Total Users</h2>
          <p className="text-3xl font-bold text-green-700">{users.length}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-purple-600">
          <h2 className="text-lg font-semibold text-gray-600">Total Bookings</h2>
          <p className="text-3xl font-bold text-purple-700">{bookings.length}</p>
        </div>
      </div>

      {/* Flights Section */}
      <section className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="bg-indigo-600 text-white px-4 py-3 flex justify-between items-center">
          <h2 className="text-lg font-semibold">Flights</h2>
          <Link
            to="/add-flight"
            className="bg-white text-indigo-600 px-3 py-1 rounded font-semibold hover:bg-gray-100 transition"
          >
            + Add Flight
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100 text-gray-700 text-sm uppercase">
              <tr>
                <th className="px-4 py-2 text-left">Flight No</th>
                <th className="px-4 py-2 text-left">Airline</th>
                <th className="px-4 py-2 text-left">Route</th>
                <th className="px-4 py-2 text-left">Departure</th>
                <th className="px-4 py-2 text-left">Seats</th>
                <th className="px-4 py-2 text-left">Price</th>
                <th className="px-4 py-2 text-left">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {flights.map((f) => (
                <tr key={f.id} className="hover:bg-gray-50 transition">
                  <td className="px-4 py-2 font-medium">{f.flight_no}</td>
                  <td className="px-4 py-2">{f.airline}</td>
                  <td className="px-4 py-2">
                    {f.from_city} → {f.to_city}
                  </td>
                  <td className="px-4 py-2 text-sm text-gray-600">
                    {new Date(f.departure).toLocaleString()}
                  </td>
                  <td className="px-4 py-2">{f.available_seats}</td>
                  <td className="px-4 py-2 font-semibold text-indigo-700">
                    ₹{f.price}
                  </td>
                  <td className="px-4 py-2 flex gap-2">
                    <button
                      onClick={() => navigate(`/edit-flight/${f.id}`)}
                      className="px-2 py-1 bg-yellow-500 text-white rounded text-xs hover:bg-yellow-600"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteFlight(f.id)}
                      className="px-2 py-1 bg-red-600 text-white rounded text-xs hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Users Section */}
      <section className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="bg-green-600 text-white px-4 py-3">
          <h2 className="text-lg font-semibold">Registered Users</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100 text-gray-700 text-sm uppercase">
              <tr>
                <th className="px-4 py-2 text-left">Name</th>
                <th className="px-4 py-2 text-left">Email</th>
                <th className="px-4 py-2 text-left">Role</th>
                <th className="px-4 py-2 text-left">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-gray-50 transition">
                  <td className="px-4 py-2 font-medium">{u.name}</td>
                  <td className="px-4 py-2">{u.email}</td>
                  <td className="px-4 py-2">
                    <span
                      className={`px-2 py-1 text-xs font-semibold rounded-full ${
                        u.role === "admin"
                          ? "bg-purple-100 text-purple-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {u.role}
                    </span>
                  </td>
                  <td className="px-4 py-2">
                    {u.role !== "admin" && (
                      <button
                        onClick={() => handleDeleteUser(u.id)}
                        className="px-3 py-1 bg-red-600 text-white rounded text-xs hover:bg-red-700 transition"
                      >
                        Delete
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Bookings Section */}
      <section className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="bg-purple-600 text-white px-4 py-3 flex justify-between items-center">
          <h2 className="text-lg font-semibold">Bookings</h2>
          <span className="text-sm opacity-90">Total: {bookings.length}</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100 text-gray-700 text-sm uppercase">
              <tr>
                <th className="px-4 py-2 text-left">Booking ID</th>
                <th className="px-4 py-2 text-left">User</th>
                <th className="px-4 py-2 text-left">Flight</th>
                <th className="px-4 py-2 text-left">Date</th>
                <th className="px-4 py-2 text-left">Status</th>
                <th className="px-4 py-2 text-left">Passengers</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {bookings.map((b) => (
                <React.Fragment key={b.id}>
                  <tr
                    className="hover:bg-gray-50 transition cursor-pointer"
                    onClick={() =>
                      setExpanded(expanded === b.id ? null : b.id)
                    }
                  >
                    <td className="px-4 py-2 font-mono text-xs text-gray-600">
                      {b.id}
                    </td>
                    <td className="px-4 py-2 font-medium">
                      {b.profiles?.name || "Unknown"}
                    </td>
                    <td className="px-4 py-2">
                      <span className="font-semibold text-indigo-700">
                        {b.flights?.airline}
                      </span>{" "}
                      ({b.flights?.flight_no})
                    </td>
                    <td className="px-4 py-2 text-sm text-gray-600">
                      {new Date(b.created_at).toLocaleString()}
                    </td>
                    <td className="px-4 py-2">
                      <span
                        className={`px-2 py-1 text-xs font-semibold rounded-full ${
                          b.status === "booked"
                            ? "bg-green-100 text-green-700"
                            : b.status === "cancelled"
                            ? "bg-red-100 text-red-700"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {b.status}
                      </span>
                    </td>
                    <td className="px-4 py-2 text-sm text-blue-600 underline">
                      {b.passengers?.length || 0} Passenger(s)
                    </td>
                  </tr>

                  {/* Expanded Passenger Details */}
                  {expanded === b.id && b.passengers && (
                    <tr className="bg-gray-50">
                      <td colSpan="6" className="p-4">
                        <h4 className="font-semibold mb-2">
                          Passenger Details:
                        </h4>
                        <ul className="space-y-1 text-sm">
                          {b.passengers.map((p, i) => (
                            <li
                              key={i}
                              className="p-2 border rounded bg-white shadow-sm"
                            >
                              <span className="font-medium">{p.name}</span> | Age:{" "}
                              {p.age} | Contact: {p.contact} | Email: {p.email}
                            </li>
                          ))}
                        </ul>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
