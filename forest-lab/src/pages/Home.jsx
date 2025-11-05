import { useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

const steps = [
  'Login dengan akun Google untuk menyimpan progres belajar Anda.',
  'Pelajari alat, prosedur K3, dan SOP dasar melalui Modul Informasi.',
  'Ambil kuis interaktif dengan timer untuk menguji pemahaman.',
  'Lihat skor dan buktikan kompetensi Anda di papan peringkat.',
]

const Home = () => {
  const { isAuthenticated, login, user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const heroImage =
    'https://images.unsplash.com/photo-1517519014922-8fc06b81424c?auto=format&fit=crop&w=1200&q=80'

  useEffect(() => {
    if (isAuthenticated && location.state?.from) {
      navigate(location.state.from.pathname, { replace: true })
    }
  }, [isAuthenticated, location.state, navigate])

  const handleStart = async () => {
    try {
      if (!isAuthenticated) {
        await login()
      }
      navigate('/info')
    } catch (err) {
      console.error('Gagal memulai modul', err)
      window.alert('Tidak dapat memulai modul. Pastikan login berhasil dan coba lagi.')
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
      <div className="space-y-6">
        <p className="inline-flex items-center gap-2 rounded-full bg-forest-100 px-4 py-2 text-sm font-semibold text-forest-700 shadow-sm">
          Website Virtual Lab Kehutanan
        </p>
        <h1 className="font-display text-4xl font-bold leading-tight text-forest-800 sm:text-5xl">
          Pengenalan Lab Kehutanan yang Interaktif dan Responsif
        </h1>
        <p className="text-lg text-forest-700">
          Kenali alat laboratorium, standar keselamatan kerja, dan prosedur operasional sebelum turun ke lapangan.{' '}
          <span className="font-semibold">Modul informasi</span> dirancang sebagai panduan belajar, sedangkan{' '}
          <span className="font-semibold">kuis interaktif</span> membantu mengukur pemahaman Anda.
        </p>

        <div className="rounded-3xl border border-forest-100 bg-white/80 p-6 shadow-lg backdrop-blur">
          <h2 className="font-display text-xl font-semibold text-forest-700">Alur Pembelajaran</h2>
          <ol className="mt-4 space-y-3 text-sm text-forest-700">
            {steps.map((step, index) => (
              <li key={step} className="flex items-start gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-forest-500 text-sm font-bold text-white shadow">
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={handleStart}
            className="rounded-full bg-forest-600 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-forest-700 focus:outline-none focus:ring-2 focus:ring-forest-300"
          >
            {isAuthenticated ? 'Mulai Modul Informasi' : 'Login & Mulai Belajar'}
          </button>
          <Link
            to="/scoreboard"
            className="rounded-full border border-forest-200 px-6 py-3 text-sm font-semibold text-forest-700 transition hover:bg-forest-100"
          >
            Lihat Scoreboard
          </Link>
        </div>

        {isAuthenticated && user?.displayName && (
          <div className="flex items-center gap-3 rounded-2xl border border-forest-100 bg-white/70 px-4 py-3 text-sm text-forest-700 shadow-sm">
            <span className="font-semibold text-forest-800">Selamat datang, {user.displayName}!</span>
            <span>Anda siap melanjutkan ke Modul Informasi.</span>
          </div>
        )}
      </div>
      <div className="relative">
        <div className="absolute inset-0 -rotate-6 rounded-3xl bg-gradient-to-br from-forest-200 to-earth-200 opacity-70 blur-xl" />
        <img
          src={heroImage}
          alt="Ilustrasi laboratorium kehutanan"
          className="relative z-10 w-full rounded-3xl object-cover shadow-2xl"
          loading="lazy"
        />
        <div className="absolute bottom-6 right-6 z-20 rounded-2xl bg-white/85 px-4 py-3 text-sm font-semibold text-forest-700 shadow-lg">
          Fokus: K3 • SOP • Alat Lab
        </div>
      </div>
    </div>
  )
}

export default Home
