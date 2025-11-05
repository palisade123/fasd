import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import leafIcon from '../assets/leaf-icon.svg'
import { useAuth } from '../context/AuthContext.jsx'

const navItems = [
  { to: '/', label: 'Beranda' },
  { to: '/info', label: 'Modul Info' },
  { to: '/quiz', label: 'Kuis' },
  { to: '/scoreboard', label: 'Scoreboard' },
]

const Navbar = () => {
  const { user, login, logout, isAuthenticated } = useAuth()
  const [authLoading, setAuthLoading] = useState(false)
  const location = useLocation()

  const handleLogin = async () => {
    try {
      setAuthLoading(true)
      await login()
    } catch (err) {
      console.error('Login gagal', err)
      window.alert('Gagal login dengan Google. Silakan coba lagi atau cek konfigurasi Firebase.')
    } finally {
      setAuthLoading(false)
    }
  }

  const handleLogout = async () => {
    try {
      setAuthLoading(true)
      await logout()
    } catch (err) {
      console.error('Logout gagal', err)
      window.alert('Gagal keluar dari akun. Coba ulangi beberapa saat lagi.')
    } finally {
      setAuthLoading(false)
    }
  }

  return (
    <header className="sticky top-0 z-30 bg-white/80 shadow-sm backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 lg:px-6">
        <Link to="/" className="flex items-center gap-3" aria-label="Beranda Website Virtual Lab">
          <img src={leafIcon} alt="Website Virtual Lab" className="h-10 w-10" />
          <div className="leading-tight">
            <p className="font-display text-lg font-semibold text-forest-700">Virtual Lab Kehutanan</p>
            <p className="text-xs text-earth-600">Pengenalan Alat • K3 • SOP</p>
          </div>
        </Link>
        <nav className="hidden items-center gap-3 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-semibold transition hover:bg-forest-100 ${
                  isActive ? 'bg-forest-500 text-white shadow-md' : 'text-forest-700'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              {user?.photoURL ? (
                <img
                  src={user.photoURL}
                  alt={user.displayName ?? 'Pengguna'}
                  className="h-10 w-10 rounded-full border-2 border-forest-200 object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-forest-200 font-display text-forest-700">
                  {(user?.displayName ?? 'P')[0]}
                </div>
              )}
              <div className="hidden text-right md:block">
                <p className="text-sm font-semibold text-forest-700">{user?.displayName}</p>
                <button
                  onClick={handleLogout}
                  disabled={authLoading}
                  className="text-xs font-semibold text-earth-600 transition hover:text-earth-500"
                >
                  {authLoading ? 'Keluar...' : 'Keluar'}
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={handleLogin}
              disabled={authLoading}
              className="rounded-full bg-forest-500 px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:bg-forest-600 focus:outline-none focus:ring-2 focus:ring-forest-300"
            >
              {authLoading ? 'Menghubungkan...' : 'Login Google'}
            </button>
          )}
        </div>
      </div>
      <nav className="flex w-full justify-around border-t border-forest-100 bg-white/90 py-2 md:hidden">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `rounded-full px-3 py-1 text-xs font-semibold transition ${
                isActive || location.pathname === item.to
                  ? 'bg-forest-500 text-white shadow'
                  : 'text-forest-700 hover:bg-forest-100'
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}

export default Navbar
