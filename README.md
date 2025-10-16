# SkyBook - Flight Booking System ✈️

A modern, full-stack flight booking application built with React, Vite, and Supabase. SkyBook provides a seamless platform for users to search, book, and manage flight tickets with an intuitive admin dashboard for flight management.

## 🌟 Features

### User Features
- **Flight Search & Booking**: Search flights by departure/arrival cities with real-time availability
- **User Authentication**: Secure login/registration system with Supabase Auth
- **Profile Management**: View and manage personal bookings and profile information
- **Ticket Management**: View boarding passes and cancel bookings
- **Responsive Design**: Mobile-friendly interface with modern UI/UX

### Admin Features
- **Admin Dashboard**: Comprehensive overview of flights, users, and bookings
- **Flight Management**: Add, edit, and delete flights with full CRUD operations
- **User Management**: View and manage registered users
- **Booking Analytics**: Monitor booking status and statistics
- **Role-based Access**: Secure admin-only routes and functionality

## 🛠 Technology Stack

### Frontend
- **React 19.1.1** - Modern JavaScript library for building user interfaces
- **Vite** - Fast build tool and development server
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework for styling
- **Lucide React** - Beautiful icon library

### Backend & Database
- **Supabase** - Open source Firebase alternative
  - Authentication service
  - PostgreSQL database
  - Real-time subscriptions
- **Supabase JS Client** - JavaScript client for database operations

### Development Tools
- **ESLint** - Code linting and formatting
- **PostCSS & Autoprefixer** - CSS processing
- **Vite Plugins** - React and Tailwind CSS integration

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager
- Supabase account and project

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd skybook
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Database Setup**
   - Create a new Supabase project
   - Run the following SQL in your Supabase SQL editor to create tables:

   ```sql
   -- Create profiles table
   CREATE TABLE profiles (
     id UUID REFERENCES auth.users ON DELETE CASCADE,
     name TEXT NOT NULL,
     email TEXT NOT NULL,
     role TEXT DEFAULT 'user',
     created_at TIMESTAMP DEFAULT NOW(),
     PRIMARY KEY (id)
   );

   -- Create flights table
   CREATE TABLE flights (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     airline TEXT NOT NULL,
     flight_no TEXT NOT NULL,
     from_city TEXT NOT NULL,
     to_city TEXT NOT NULL,
     departure TIMESTAMP NOT NULL,
     available_seats INTEGER NOT NULL DEFAULT 100,
     price DECIMAL(10,2) NOT NULL
   );

   -- Create bookings table
   CREATE TABLE bookings (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     user_id UUID REFERENCES auth.users ON DELETE CASCADE,
     flight_id UUID REFERENCES flights ON DELETE CASCADE,
     status TEXT DEFAULT 'booked',
     created_at TIMESTAMP DEFAULT NOW()
   );

   -- Enable Row Level Security
   ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
   ALTER TABLE flights ENABLE ROW LEVEL SECURITY;
   ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

   -- Create policies
   CREATE POLICY "Users can view own profile" ON profiles FOR SELECT USING (auth.uid() = id);
   CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
   CREATE POLICY "Users can insert own profile" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);

   CREATE POLICY "Everyone can view flights" ON flights FOR SELECT USING (true);
   CREATE POLICY "Only admins can manage flights" ON flights FOR ALL USING (
     EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
   );

   CREATE POLICY "Users can view own bookings" ON bookings FOR SELECT USING (auth.uid() = user_id);
   CREATE POLICY "Users can create own bookings" ON bookings FOR INSERT WITH CHECK (auth.uid() = user_id);
   CREATE POLICY "Users can update own bookings" ON bookings FOR UPDATE USING (auth.uid() = user_id);
   ```

5. **Create Admin User**
   Run the initialization script:
   ```bash
   node src/initAdmin.js
   ```
   This creates an admin user: `admin@skybook.com` / `Admin@123`

6. **Start Development Server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) to view the application

## 📁 Project Structure

```
skybook/
├── public/
│   ├── airplane.png          # App icon
│   └── vite.svg             # Vite logo
├── src/
│   ├── assets/              # Static assets
│   │   └── react.svg
│   ├── components/          # Reusable components
│   │   ├── FlightCard.jsx   # Flight display component
│   │   ├── NavBar.jsx       # Navigation component
│   │   └── ProtectedRoute.jsx # Route protection
│   ├── pages/               # Page components
│   │   ├── Home.jsx         # Landing page with search
│   │   ├── Login.jsx        # User login
│   │   ├── Register.jsx     # User registration
│   │   ├── Profile.jsx      # User profile & bookings
│   │   ├── Booking.jsx      # Flight booking
│   │   ├── Ticket.jsx       # Boarding pass
│   │   ├── AdminDashboard.jsx # Admin panel
│   │   ├── AddFlight.jsx    # Add new flight
│   │   └── EditFlight.jsx   # Edit flight details
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # App entry point
│   ├── supabaseClient.js    # Supabase configuration
│   ├── index.css            # Global styles
│   └── initAdmin.js         # Admin user creation script
├── package.json             # Dependencies and scripts
├── vite.config.js           # Vite configuration
├── tailwind.config.cjs      # Tailwind CSS configuration
└── eslint.config.js         # ESLint configuration
```

## 🎯 Key Features Explained

### Flight Search System
- Real-time flight filtering by departure/arrival cities
- Date-based search functionality
- Price and availability display
- Popular destinations showcase

### Booking Management
- Secure UPI payment integration
- Booking confirmation and ticket generation
- Booking cancellation functionality
- Real-time seat availability updates

### Admin Dashboard
- Comprehensive flight inventory management
- User registration monitoring
- Booking analytics and status tracking
- Role-based access control

### User Experience
- Responsive design for all devices
- Modern UI with smooth animations
- Intuitive navigation and user flow
- Real-time updates and notifications

## 🔐 Authentication & Security

- **Supabase Auth**: Secure user authentication
- **Row Level Security**: Database-level access control
- **Protected Routes**: Frontend route protection
- **Role-based Access**: Admin vs user permissions
- **JWT Tokens**: Secure session management

## 📊 Database Schema

### Profiles Table
- User profile information and roles
- Linked to Supabase Auth users

### Flights Table
- Flight details, routes, and pricing
- Seat availability tracking

### Bookings Table
- User-flight relationships
- Booking status management

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel/Netlify
1. Connect your GitHub repository
2. Set environment variables in deployment platform
3. Deploy automatically on push

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Lalit Goyal**
- Team Member, SkyBook Development Team

## 🙏 Acknowledgments

- Supabase for the amazing backend infrastructure
- Tailwind CSS for the beautiful styling system
- React community for continuous innovation
- Lucide React for the elegant icons

---

**SkyBook** - Your gateway to seamless flight booking experiences! ✈️
