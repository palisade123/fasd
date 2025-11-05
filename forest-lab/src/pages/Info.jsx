import { useEffect, useState } from 'react'
import { collection, getDocs, orderBy, query } from 'firebase/firestore'
import { db } from '../firebase/config.js'
import { defaultTools } from '../data/localData.js'

const Info = () => {
  const [tools, setTools] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [source, setSource] = useState('')

  useEffect(() => {
    const fetchTools = async () => {
      setLoading(true)
      setError(null)

      try {
        const toolsQuery = query(collection(db, 'alat_lab'), orderBy('nama', 'asc'))
        const snapshot = await getDocs(toolsQuery)

        if (snapshot.empty) {
          setTools(defaultTools)
          setSource('Data default (Firestore kosong)')
        } else {
          const docs = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
          const normalized = docs.map((item) => ({
            id: item.id,
            name: item.nama ?? item.name,
            description: item.deskripsi ?? item.description,
            safetyTips: item.safetyTips ?? item.k3 ?? [],
            maintenance: item.maintenance ?? item.perawatan ?? '',
            image: item.gambar ?? item.image ?? '',
          }))
          setTools(normalized)
          setSource('Firestore')
        }
      } catch (err) {
        console.warn('Gagal membaca koleksi alat_lab, menggunakan data default', err)
        setTools(defaultTools)
        setSource('Data default (fallback)')
        setError('Gagal memuat data dari Firestore, menampilkan data default untuk sementara.')
      } finally {
        setLoading(false)
      }
    }

    fetchTools()
  }, [])

  if (loading) {
    return (
      <div className="grid place-items-center py-20">
        <p className="rounded-full bg-white/80 px-6 py-3 font-semibold text-forest-700 shadow">Memuat data alat...</p>
      </div>
    )
  }

  return (
    <section className="space-y-6">
      <header className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-widest text-forest-500">Modul Informasi</p>
        <h1 className="font-display text-3xl font-bold text-forest-800 md:text-4xl">
          Kenali Alat dan Prosedur Dasar Lab Kehutanan
        </h1>
        <p className="text-forest-700">
          Gunakan modul ini untuk memahami fungsi alat, prosedur keselamatan, dan tips perawatan sebelum Anda mengikuti
          kuis. Data bersumber dari koleksi{' '}
          <code className="rounded bg-forest-100 px-2 py-1 text-sm">alat_lab</code> di Firestore.
        </p>
        {source && (
          <p className="text-xs font-semibold text-earth-600">Sumber data: {source}</p>
        )}
        {error && (
          <p className="rounded-xl border border-earth-200 bg-earth-50 px-4 py-3 text-sm text-earth-700 shadow-sm">
            {error}
          </p>
        )}
      </header>

      <div className="grid gap-6 sm:grid-cols-2">
        {tools.map((tool) => (
          <article
            key={tool.id}
            className="group overflow-hidden rounded-3xl border border-forest-100 bg-white/80 shadow-lg backdrop-blur transition hover:-translate-y-1 hover:shadow-2xl"
          >
            {tool.image ? (
              <img
                src={tool.image}
                alt={tool.name}
                className="h-48 w-full object-cover transition duration-500 group-hover:scale-105"
                loading="lazy"
              />
            ) : (
              <div className="flex h-48 w-full items-center justify-center bg-forest-100 text-forest-600">
                Tidak ada gambar
              </div>
            )}
            <div className="space-y-4 p-6">
              <div>
                <h2 className="font-display text-xl font-semibold text-forest-800">{tool.name}</h2>
                <p className="mt-2 text-sm text-forest-700">{tool.description}</p>
              </div>
              {tool.safetyTips?.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-forest-700">Poin K3:</h3>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-forest-700">
                    {tool.safetyTips.map((tip, index) => (
                      <li key={`${tool.id}-tip-${index}`}>{tip}</li>
                    ))}
                  </ul>
                </div>
              )}
              {tool.maintenance && (
                <div>
                  <h3 className="text-sm font-semibold text-forest-700">Perawatan:</h3>
                  <p className="mt-1 text-sm text-forest-700">{tool.maintenance}</p>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Info
