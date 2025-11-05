import { Outlet } from 'react-router-dom'
import Navbar from './Navbar.jsx'

const Layout = () => {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-forest-50 via-white to-earth-50">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 lg:px-6">
        <Outlet />
      </main>
      <footer className="bg-forest-900/90 py-4 text-center text-sm text-forest-50">
        <p className="font-semibold">Website Virtual Lab: Pengenalan Lab Kehutanan</p>
        <p className="text-forest-200">
          Alur belajar: Login → Modul Informasi → Kuis Interaktif → Scoreboard
        </p>
      </footer>
    </div>
  )
}

export default Layout
