import React, { useEffect, useState } from "react"
import { supabase } from "../supabaseClient"
import FlightCard from "../components/FlightCard"
import { Link } from "react-router-dom"

export default function Home() {
  const [flights, setFlights] = useState([])
  const [loading, setLoading] = useState(true)
  const [departure, setDeparture] = useState("")
  const [arrival, setArrival] = useState("")

  useEffect(() => {
    fetchFlights()
  }, [])

  async function fetchFlights() {
    setLoading(true)
    const { data, error } = await supabase
      .from("flights")
      .select("*")
      .gte("departure", new Date().toISOString())
      .order("departure", { ascending: true })

    if (error) console.error(error)
    else setFlights(data || [])
    setLoading(false)
  }

  const filteredFlights = flights.filter(
    (f) =>
      (departure ? f.from_city?.toLowerCase().includes(departure.toLowerCase()) : true) &&
      (arrival ? f.to_city?.toLowerCase().includes(arrival.toLowerCase()) : true)
  )

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center">
        <img
          src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1474&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Airplane"
          className="absolute inset-0 w-full h-full object-cover opacity-90"
        />

        {/* <div className="absolute inset-0 bg-black bg-opacity-80"></div> */}
        <div className="relative z-0 text-center text-black px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            Escape to the skyes on your terms ✈️
          </h1>
          <p className="text-sm md:text-lg max-w-2xl mx-auto">
            Find affordable airline tickets and travel the world with SkyBook.
          </p>
        </div>
      </section>

      {/* Search Form */}
      <section className="max-w-4xl mx-auto bg-white p-6 rounded-xl shadow-lg -mt-10 mb-12 relative z-20">
        <h2 className="text-xl font-semibold mb-4">Search Flights</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            className="w-full p-3 border rounded"
            placeholder="Departure City"
            value={departure}
            onChange={(e) => setDeparture(e.target.value)}
          />
          <input
            className="w-full p-3 border rounded"
            placeholder="Arrival City"
            value={arrival}
            onChange={(e) => setArrival(e.target.value)}
          />


          {/* <input type="date" className="w-full p-3 border rounded" /> */}
          <input
            type="date"
            className="w-full p-3 border rounded"
            min={new Date().toISOString().split("T")[0]} // previous dates disable
          />

          <button
            onClick={fetchFlights}
            className="bg-yellow-500 text-black px-6 py-3 rounded hover:bg-yellow-600 transition font-semibold"
          >
            Search
          </button>
        </div>
      </section>

      {/* Flight Results */}
      <section className="max-w-6xl mx-auto px-6 mb-16">
        <h2 className="text-2xl font-bold mb-6">Available Flights</h2>
        {loading ? (
          <div className="text-gray-500">Loading flights...</div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {filteredFlights.length === 0 && (
              <div className="text-gray-600">No flights available.</div>
            )}
            {filteredFlights.map((f) => (
              <FlightCard key={f.id} flight={f} />
            ))}
          </div>
        )}
      </section>

      {/* Featured Destinations */}
      <section className="bg-white py-12">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-xl font-semibold mb-6 text-center">
            Popular Destinations
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              {
                city: "London",
                img: "https://plus.unsplash.com/premium_photo-1682056762907-23d08f913805?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
              },
              {
                city: "Paris",
                img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?fm=jpg&w=800&fit=crop",
              },
              {
                city: "Dubai",
                img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
              },
              {
                city: "New York",
                img: "https://plus.unsplash.com/premium_photo-1680284197408-0f83f185818b?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
              },
            ].map((d, i) => (
              <div
                key={i}
                className="relative rounded-lg overflow-hidden shadow group cursor-pointer"
              >
                <img
                  src={d.img}
                  alt={d.city}
                  className="w-full h-40 object-cover group-hover:scale-105 transition"
                />
                <div className="absolute inset-0 bg-opacity-30 flex items-end p-2">
                  <p className="text-white text-sm font-semibold">{d.city}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-6 text-center">
        <div className="p-6 bg-white rounded-lg shadow">
          <h4 className="text-2xl font-bold text-green-600">1M+</h4>
          <p className="text-gray-600 text-sm">Happy Travelers</p>
        </div>
        <div className="p-6 bg-white rounded-lg shadow">
          <h4 className="text-2xl font-bold text-green-600">100+</h4>
          <p className="text-gray-600 text-sm">Airline Partners</p>
        </div>
        <div className="p-6 bg-white rounded-lg shadow">
          <h4 className="text-2xl font-bold text-green-600">24/7</h4>
          <p className="text-gray-600 text-sm">Customer Support</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-6 py-12">
        <h3 className="text-xl font-semibold mb-4 text-center">
          Frequently Asked Questions
        </h3>
        <div className="space-y-3">
          <details className="bg-white rounded-lg shadow p-4">
            <summary className="cursor-pointer font-medium">
              Can I cancel my flight?
            </summary>
            <p className="text-sm text-gray-600 mt-2">
              Yes, you can cancel your flight anytime before the scheduled departure, giving you the flexibility to adjust your travel plans when unexpected changes come up. The cancellation process is simple—just log in to your profile, navigate to the "My Bookings" section, and select the flight you wish to cancel. Please note that refunds and charges depend on the specific airline’s policy, as some may offer full refunds while others might deduct a cancellation fee. At SkyBook, we aim to make cancellations as hassle-free as possible by ensuring your request is processed quickly and transparently, so you can book with peace of mind knowing that your travel plans remain flexible.
            </p>
          </details>
          <details className="bg-white rounded-lg shadow p-4">
            <summary className="cursor-pointer font-medium">
              Do you offer student discounts?
            </summary>
            <p className="text-sm text-gray-600 mt-2">
              Yes, we offer special student discounts on select routes to make air travel more affordable for young travelers pursuing their education. These discounts are designed to help students save on travel expenses while staying connected with family, friends, and educational opportunities around the world. To avail of these offers, students are usually required to provide valid identification such as a student ID card or proof of enrollment at the time of booking or check-in. The discounted fares may also come with additional benefits, such as extra baggage allowance or flexible change policies, depending on the airline. At SkyBook, we understand that student life often comes with budget constraints, so we partner with trusted airlines to ensure students can enjoy both affordability and convenience without compromising on comfort and reliability.
            </p>
          </details>
          <details className="bg-white rounded-lg shadow p-4">
            <summary className="cursor-pointer font-medium">
              Insurance Policy?
            </summary>
            <p className="text-sm text-gray-600 mt-2">
              Flight insurance for passengers typically provides coverage for unexpected events related to air travel, such as flight delays, cancellations, trip interruptions, and lost, damaged, or stolen baggage, up to the plan's specified limits.
              This type of insurance is often available as an add-on when booking an airline ticket, either directly through an airline or a third-party site.
              The coverage is generally secondary to compensation from the airline, meaning a claim must first be filed with the airline under the 'contract of carriage' before the flight insurance policy covers any remaining difference up to its limit.
            </p>
          </details>
        </div>
      </section>

      {/* about us */}
      <section className="bg-white py-12 ">
        <div className="max-w-6xl mx-auto px-6 text-center space-y-6">
          <h3 className="text-2xl font-bold mb-4">Meet Our Team</h3>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm">
            At <span className="font-semibold text-indigo-600">SkyBook</span>, we are passionate about making air travel simple, affordable, and accessible for everyone.
            Behind the scenes, our dedicated team works tirelessly to build trust and deliver world-class travel solutions.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6">
            <div className="bg-gray-50 p-6 rounded-lg shadow text-center">
              <h4 className="font-semibold text-lg">Lilyna</h4>
              <p className="text-gray-500 text-sm">Founder</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg shadow text-center">
              <h4 className="font-semibold text-lg">MD Nafeesh</h4>
              <p className="text-gray-500 text-sm">CEO</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg shadow text-center">
              <h4 className="font-semibold text-lg">Lalit Goyal</h4>
              <p className="text-gray-500 text-sm">Team Member</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-xs text-gray-500 py-6 border-t">
        © 2025 SkyBook. All rights reserved.
      </footer>
    </div>
  )
}
