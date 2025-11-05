import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <section className="grid place-items-center py-20 text-center">
      <div className="space-y-4 rounded-3xl border border-forest-100 bg-white/80 px-8 py-12 shadow-lg">
        <p className="text-sm font-semibold uppercase tracking-widest text-earth-500">404</p>
        <h1 className="font-display text-3xl font-bold text-forest-800">Halaman tidak ditemukan</h1>
        <p className="max-w-md text-sm text-forest-700">
          Maaf, halaman yang Anda cari tidak tersedia. Silakan kembali ke beranda untuk melanjutkan perjalanan belajar di
          Virtual Lab Kehutanan.
        </p>
        <Link
          to="/"
          className="inline-flex items-center justify-center rounded-full bg-forest-600 px-6 py-2 text-sm font-semibold text-white shadow transition hover:bg-forest-700"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </section>
  )
}

export default NotFound
