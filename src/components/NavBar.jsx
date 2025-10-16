import React, { useEffect, useState } from "react"
import { Link, useNavigate, useLocation } from "react-router-dom"
import { supabase } from "../supabaseClient"
import { Plane } from "lucide-react" // flight icon

export default function NavBar({ session }) {
  const [role, setRole] = useState(null)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    async function fetchRole() {
      if (session?.user) {
        const { data, error } = await supabase
          .from("profiles")
          .select("role")
          .eq("id", session.user.id)
          .single()

        if (!error) setRole(data?.role)
      }
    }
    fetchRole()
  }, [session])

  async function handleLogout() {
    await supabase.auth.signOut()
    navigate("/login")
  }

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">
        {/* Brand with Flight Icon */}
        <Link to="/" className="flex items-center gap-2">
          <Plane className="w-7 h-7 text-blue-600" />
          <span className="text-xl font-extrabold text-blue-600 tracking-tight">
            SkyBook
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-6">
          {session?.user ? (
            <>
              <Link
                to="/profile"
                className="text-gray-700 font-medium hover:text-blue-600 transition text-sm md:text-base"
              >
                Profile
              </Link>
              {role === "admin" && (
                <Link
                  to="/admin"
                  className="text-gray-700 font-medium hover:text-blue-600 transition text-sm md:text-base"
                >
                  Admin
                </Link>
              )}
              <button
                onClick={handleLogout}
                className="px-4 py-2 text-sm md:text-base bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              {location.pathname !== "/login" && (
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm md:text-base bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  Login
                </Link>
              )}
              {location.pathname !== "/register" && (
                <Link
                  to="/register"
                  className="px-4 py-2 text-sm md:text-base bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  Register
                </Link>
              )}
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
