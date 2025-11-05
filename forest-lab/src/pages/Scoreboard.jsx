import { formatDistanceToNow } from 'date-fns'
import { id as localeId } from 'date-fns/locale'
import { useEffect, useState } from 'react'
import { collection, getDocs, limit, orderBy, query } from 'firebase/firestore'
import { db } from '../firebase/config.js'

const Scoreboard = () => {
  const [entries, setEntries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchScoreboard = async () => {
      setLoading(true)
      setError(null)
      try {
        const scoreboardQuery = query(collection(db, 'scoreboard'), orderBy('score', 'desc'), limit(10))
        const snapshot = await getDocs(scoreboardQuery)

        if (snapshot.empty) {
          setEntries([])
        } else {
          const docs = snapshot.docs.map((doc) => {
            const data = doc.data()
            return {
              id: doc.id,
              name: data.namaPengguna ?? 'Anonim',
              photo: data.fotoPengguna ?? '',
              score: data.score ?? 0,
              correct: data.totalBenar ?? 0,
              total: data.totalSoal ?? 0,
              duration: data.durasiDetik ?? 0,
              timeSpent: data.waktuSelesaiDetik ?? 0,
              finishedAt: data.createdAt?.toDate?.() ?? null,
            }
          })
          setEntries(docs)
        }
      } catch (err) {
        console.error('Gagal memuat scoreboard', err)
        setEntries([])
        setError('Belum dapat membaca data scoreboard dari Firestore. Pastikan aturan keamanan sudah mengizinkan read.')
      } finally {
        setLoading(false)
      }
    }

    fetchScoreboard()
  }, [])

  return (
    <section className="space-y-6">
      <header className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-widest text-forest-500">Scoreboard</p>
        <h1 className="font-display text-3xl font-bold text-forest-800">10 Skor Terbaik Virtual Lab</h1>
        <p className="text-forest-700">
          Data diambil secara langsung dari koleksi <code className="rounded bg-forest-100 px-2 py-1 text-sm">scoreboard</code>{' '}
          di Firestore dan diurutkan berdasarkan skor tertinggi.
        </p>
        {error && (
          <p className="rounded-xl border border-earth-200 bg-earth-50 px-4 py-3 text-sm text-earth-700 shadow-sm">
            {error}
          </p>
        )}
      </header>

      {loading ? (
        <div className="grid place-items-center py-20">
          <p className="rounded-full bg-white/80 px-6 py-3 font-semibold text-forest-700 shadow">
            Mengambil data scoreboard...
          </p>
        </div>
      ) : entries.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-forest-200 bg-white/70 px-6 py-12 text-center text-forest-700">
          Belum ada skor tersimpan. Jadilah yang pertama menyelesaikan kuis!
        </div>
      ) : (
        <ol className="space-y-4">
          {entries.map((entry, index) => (
            <li
              key={entry.id}
              className="flex items-center justify-between gap-4 rounded-3xl border border-forest-100 bg-white/85 px-5 py-4 shadow-sm"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-forest-500 text-lg font-bold text-white shadow">
                  {index + 1}
                </span>
                {entry.photo ? (
                  <img
                    src={entry.photo}
                    alt={entry.name}
                    className="h-12 w-12 rounded-full border-2 border-forest-200 object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-forest-100 font-display text-lg text-forest-700">
                    {entry.name.slice(0, 1)}
                  </div>
                )}
                <div>
                  <p className="font-semibold text-forest-800">{entry.name}</p>
                  <p className="text-xs text-forest-600">
                    {entry.correct}/{entry.total} benar · selesai dalam {Math.max(entry.timeSpent, 0)} detik
                  </p>
                  {entry.finishedAt && (
                    <p className="text-xs text-forest-500">
                      {formatDistanceToNow(entry.finishedAt, { addSuffix: true, locale: localeId })}
                    </p>
                  )}
                </div>
              </div>
              <div className="rounded-full bg-forest-700 px-6 py-2 text-sm font-semibold text-white shadow">
                Skor {entry.score}
              </div>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}

export default Scoreboard
