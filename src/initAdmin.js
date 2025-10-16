import { supabase } from "./supabaseClient"

async function createAdmin() {
  const { data, error } = await supabase.auth.signUp({
    email: "admin@skybook.com",
    password: "Admin@123",
    options: {
      data: { name: "Admin User" }
    }
  })

  if (error) {
    console.error("Error creating admin:", error.message)
    return
  }

  const user = data.user
  if (user) {
    await supabase.from("profiles").upsert([
      { id: user.id, name: "Admin User", email: "admin@skybook.com", role: "admin" }
    ])
    console.log("✅ Admin user created:", user.email)
  }
}

createAdmin()
