import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  addDoc,
  collection,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
} from 'firebase/firestore'
import { db } from '../firebase/config.js'
import { defaultQuizDurationSeconds, defaultQuizQuestions } from '../data/localData.js'
import { useAuth } from '../context/AuthContext.jsx'

const Quiz = () => {
  const { user } = useAuth()
  const [questions, setQuestions] = useState([])
  const [status, setStatus] = useState('loading')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [timeLeft, setTimeLeft] = useState(defaultQuizDurationSeconds)
  const [totalDuration, setTotalDuration] = useState(defaultQuizDurationSeconds)
  const [error, setError] = useState(null)
  const [saveState, setSaveState] = useState('idle')
  const [completionMeta, setCompletionMeta] = useState(null)

  const currentQuestion = questions[currentIndex]
  const progress = useMemo(() => {
    if (questions.length === 0) {
      return 0
    }
    return ((currentIndex + 1) / questions.length) * 100
  }, [currentIndex, questions.length])

  useEffect(() => {
    const fetchQuestions = async () => {
      setStatus('loading')
      setError(null)

      try {
        const quizQuery = query(collection(db, 'soal_kuis'), orderBy('urutan', 'asc'))
        const snapshot = await getDocs(quizQuery)

        if (snapshot.empty) {
          setQuestions(defaultQuizQuestions)
          setTotalDuration(defaultQuizDurationSeconds)
          setTimeLeft(defaultQuizDurationSeconds)
        } else {
          const docs = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
          const normalized = docs.map((item, index) => ({
            id: item.id ?? index.toString(),
            question: item.pertanyaan ?? item.question,
            options: item.pilihan ?? item.options ?? [],
            answerIndex:
              typeof item.jawabanBenarIndex === 'number'
                ? item.jawabanBenarIndex
                : typeof item.jawabanBenar === 'number'
                  ? item.jawabanBenar
                  : 0,
            explanation: item.pembahasan ?? item.explanation ?? '',
          }))

          const availableQuestions = normalized.filter((item) => item.question && item.options.length >= 2)
          setQuestions(availableQuestions.length > 0 ? availableQuestions : defaultQuizQuestions)

          const configuredDuration =
            Number(snapshot.docs[0]?.data()?.durasi) || Number(snapshot.docs[0]?.data()?.durationSeconds)
          const finalDuration = configuredDuration > 30 ? configuredDuration : defaultQuizDurationSeconds
          setTotalDuration(finalDuration)
          setTimeLeft(finalDuration)
        }

        setStatus('ready')
      } catch (err) {
        console.warn('Gagal membaca koleksi soal_kuis, menggunakan data default', err)
        setQuestions(defaultQuizQuestions)
        setTotalDuration(defaultQuizDurationSeconds)
        setTimeLeft(defaultQuizDurationSeconds)
        setStatus('ready')
        setError('Gagal memuat soal dari Firestore, menggunakan soal default untuk saat ini.')
      }
    }

    fetchQuestions()
  }, [])

  useEffect(() => {
    if (status !== 'ready') {
      return undefined
    }

    if (timeLeft <= 0) {
      finalizeQuiz('timeout')
      return undefined
    }

    const interval = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)

    return () => clearInterval(interval)
  }, [status, timeLeft, finalizeQuiz])

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const handleSelectOption = (optionIndex) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionIndex }))
  }

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0))
  }

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => Math.min(prev + 1, questions.length - 1))
    }
  }

  const calculateScore = useCallback(() => {
    const total = questions.length
    const correct = questions.reduce(
      (acc, question) => (answers[question.id] === question.answerIndex ? acc + 1 : acc),
      0,
    )
    const score = total > 0 ? Math.round((correct / total) * 100) : 0
    return { score, total, correct }
  }, [answers, questions])

  const finalizeQuiz = useCallback(
    async (reason = 'completed') => {
      if (status === 'finished' || questions.length === 0) {
        return
      }

      setStatus('submitting')
      const { score, total, correct } = calculateScore()
      const timeSpent = totalDuration - timeLeft
      const metadata = { score, total, correct, timeSpent: Math.max(timeSpent, 0), reason }
      setCompletionMeta(metadata)

      if (!user) {
        setSaveState('skipped')
        setStatus('finished')
        return
      }

      try {
        setSaveState('saving')
        await addDoc(collection(db, 'scoreboard'), {
          userId: user.uid,
          namaPengguna: user.displayName ?? 'Pengguna',
          fotoPengguna: user.photoURL ?? '',
          score,
          totalBenar: correct,
          totalSoal: total,
          waktuSelesaiDetik: metadata.timeSpent,
          durasiDetik: totalDuration,
          alasanSelesai: reason,
          createdAt: serverTimestamp(),
        })
        setSaveState('saved')
      } catch (err) {
        console.error('Gagal menyimpan skor ke Firestore', err)
        setSaveState('error')
        setError('Skor berhasil dihitung, namun gagal disimpan ke Firestore. Coba lagi nanti.')
      } finally {
        setStatus('finished')
      }
    },
    [calculateScore, questions.length, timeLeft, totalDuration, user, status],
  )

  const handleSubmit = () => {
    finalizeQuiz('submitted')
  }

  if (status === 'loading') {
    return (
      <div className="grid place-items-center py-20">
        <p className="rounded-full bg-white/80 px-6 py-3 font-semibold text-forest-700 shadow">Menyiapkan kuis...</p>
      </div>
    )
  }

  if (status === 'finished' && completionMeta) {
    const { score, total, correct, timeSpent, reason } = completionMeta
    return (
      <section className="mx-auto max-w-3xl space-y-6">
        <header className="space-y-3 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-forest-500">Hasil Kuis</p>
          <h1 className="font-display text-3xl font-bold text-forest-800">Skor Anda: {score}</h1>
          <p className="text-forest-700">
            Jawaban benar {correct} dari {total} soal. Waktu penyelesaian {formatTime(timeSpent)}.
          </p>
          <p className="text-xs font-semibold text-earth-600">Status penyimpanan skor: {saveState}</p>
          {reason === 'timeout' && (
            <p className="rounded-full bg-earth-100 px-3 py-1 text-xs font-semibold text-earth-700">
              Waktu habis, kuis dikumpulkan otomatis.
            </p>
          )}
          {error && (
            <p className="rounded-xl border border-earth-200 bg-earth-50 px-4 py-3 text-sm text-earth-700 shadow-sm">
              {error}
            </p>
          )}
        </header>

        <div className="space-y-4 rounded-3xl border border-forest-100 bg-white/80 p-6 shadow-lg">
          <h2 className="font-display text-xl font-semibold text-forest-700">Rangkuman Jawaban</h2>
          <ol className="space-y-4 text-sm text-forest-700">
            {questions.map((question, index) => {
              const selected = answers[question.id]
              const isCorrect = selected === question.answerIndex
              return (
                <li key={question.id} className="space-y-2">
                  <p className="font-semibold text-forest-800">
                    {index + 1}. {question.question}
                  </p>
                  <p className={isCorrect ? 'text-forest-600' : 'text-earth-600'}>
                    Jawaban Anda: {selected !== undefined ? question.options[selected] : 'Belum menjawab'}
                  </p>
                  <p className="text-forest-700">Jawaban benar: {question.options[question.answerIndex]}</p>
                  {question.explanation && <p className="text-xs text-forest-600">{question.explanation}</p>}
                </li>
              )
            })}
          </ol>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={() => window.location.reload()}
            className="rounded-full bg-forest-600 px-6 py-3 text-sm font-semibold text-white shadow transition hover:bg-forest-700"
          >
            Ambil Ulang Kuis
          </button>
        </div>
      </section>
    )
  }

  if (!currentQuestion) {
    return (
      <div className="grid place-items-center py-20">
        <p className="rounded-full bg-white/80 px-6 py-3 font-semibold text-earth-700 shadow">
          Tidak ada soal tersedia saat ini.
        </p>
      </div>
    )
  }

  return (
    <section className="space-y-6">
      <header className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-forest-500">Kuis Interaktif</p>
            <h1 className="font-display text-3xl font-bold text-forest-800">Selesaikan semua soal sebelum waktu habis</h1>
            {error && <p className="text-xs font-semibold text-earth-600">{error}</p>}
          </div>
          <div className="rounded-full bg-forest-800 px-5 py-2 text-sm font-semibold text-white shadow-lg">
            Sisa waktu: {formatTime(timeLeft)}
          </div>
        </div>
        <div className="h-3 w-full overflow-hidden rounded-full bg-forest-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-forest-500 to-earth-400 transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </header>

      <article className="space-y-6 rounded-3xl border border-forest-100 bg-white/85 p-6 shadow-xl">
        <div className="flex items-center justify-between text-sm text-forest-600">
          <p>Soal ke-{currentIndex + 1} dari {questions.length}</p>
          <p>Nilai otomatis dihitung setelah submit</p>
        </div>
        <div className="space-y-4">
          <h2 className="font-display text-xl font-semibold text-forest-800">{currentQuestion.question}</h2>
          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => {
              const isSelected = answers[currentQuestion.id] === index
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => handleSelectOption(index)}
                  className={`w-full rounded-2xl border px-4 py-3 text-left text-sm transition focus:outline-none focus:ring-2 ${
                    isSelected
                      ? 'border-forest-500 bg-forest-100 font-semibold text-forest-700'
                      : 'border-forest-100 bg-white text-forest-700 hover:border-forest-200 hover:bg-forest-50'
                  }`}
                >
                  <span className="mr-3 inline-flex h-6 w-6 items-center justify-center rounded-full border border-forest-200 text-xs font-semibold">
                    {String.fromCharCode(65 + index)}
                  </span>
                  {option}
                </button>
              )
            })}
          </div>
        </div>
      </article>

      <footer className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="rounded-full border border-forest-200 px-6 py-2 text-sm font-semibold text-forest-700 transition disabled:cursor-not-allowed disabled:opacity-50"
        >
          Sebelumnya
        </button>
        <div className="flex flex-1 justify-end gap-3">
          {currentIndex < questions.length - 1 ? (
            <button
              onClick={handleNext}
              className="rounded-full bg-forest-500 px-6 py-2 text-sm font-semibold text-white shadow transition hover:bg-forest-600"
            >
              Soal Berikutnya
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="rounded-full bg-forest-700 px-6 py-2 text-sm font-semibold text-white shadow transition hover:bg-forest-800"
            >
              Kumpulkan Jawaban
            </button>
          )}
        </div>
      </footer>
    </section>
  )
}

export default Quiz
