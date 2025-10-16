import React, { useState } from "react"
import { supabase } from "../supabaseClient"
import { useNavigate } from "react-router-dom"

export default function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) return setError(error.message)
    navigate("/")
  }

  return (
    <div className="flex min-h-[90vh]">
      {/* Left Image Section */}
      <div className="hidden md:flex w-1/2 relative">
        <img
          src="https://plus.unsplash.com/premium_photo-1679830513886-e09cd6dc3137?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Flight"
          className="w-full h-[90vh] object-cover rounded-3xl"
        />
        <div className="absolute bottom-30 left-6 bg-black/60 text-white p-4 rounded-xl text-lg font-semibold max-w-sm">
          Whether you're dreaming of sun-soaked beaches, bustling cityscapes,
          or serene mountain retreats — your adventure starts here.
        </div>
      </div>

      {/* Right Form Section */}
      <div className="flex w-full md:w-1/2 items-center justify-center p-8 bg-white rounded-3xl ">
        <div className="w-full max-w-md space-y-6">
          <h2 className="text-3xl font-bold text-gray-900">
            Your Gateway to <br /> Unforgettable Journeys
          </h2>
          <p className="text-gray-600 text-sm">
            Ready to embark on your next adventure? Log in now and let Traveler
            take you there.
          </p>

          {error && <div className="text-red-600">{error}</div>}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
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
            <div className="flex items-center justify-between text-sm">
            </div>
            <button className="w-full py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition">
              Login
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4">
            <hr className="flex-1 border-gray-300" />
            <span className="text-sm text-gray-500">Or</span>
            <hr className="flex-1 border-gray-300" />
          </div>

          {/* Create Account */}
          <p className="text-sm text-gray-600 text-center">
            New to Traveler?{" "}
            <a href="/register" className="text-indigo-600 hover:underline">
              Create an Account
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
