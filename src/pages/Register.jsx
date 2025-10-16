import React, { useState } from "react"
import { supabase } from "../supabaseClient"
import { useNavigate } from "react-router-dom"

export default function Register() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    if (!email || !password || !name) return setError("Fill all fields")

    const { data, error: signErr } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { name } },
    })

    if (signErr) return setError(signErr.message)

    const user = data.user
    if (user) {
      await supabase
        .from("profiles")
        .insert([{ id: user.id, name, email, role: "user" }])
    }

    navigate("/login")
  }

  return (
    <div className="flex min-h-[90vh]">
      {/* Left Image Section */}
      <div className="hidden md:flex w-1/2 relative">
        <img
          src="https://images.unsplash.com/photo-1632133940062-1c532c8a7f18?q=80&w=707&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Travel"
          className="w-full h-[90vh] object-cover rounded-3xl"
        />
        <div className="absolute bottom-20 left-6 bg-black/60 text-white p-4 rounded-xl text-lg font-semibold max-w-sm">
          Create your account and start your unforgettable journey today.
        </div>
      </div>

      {/* Right Form Section */}
      <div className="flex w-full md:w-1/2 items-center justify-center p-8 bg-white">
        <div className="w-full max-w-md space-y-6">
          <h2 className="text-3xl font-bold text-gray-900">Create Account</h2>
          <p className="text-gray-600 text-sm">
            Join us today and explore flights, destinations, and travel offers.
          </p>

          {error && <div className="text-red-600">{error}</div>}

          {/* Register Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button className="w-full py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition">
              Register
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4">
            <hr className="flex-1 border-gray-300" />
            <span className="text-sm text-gray-500">Or</span>
            <hr className="flex-1 border-gray-300" />
          </div>


          {/* Already Have Account */}
          <p className="text-sm text-gray-600 text-center">
            Already have an account?{" "}
            <a href="/login" className="text-indigo-600 hover:underline">
              Login
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
