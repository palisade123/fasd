import leafIcon from '../assets/leaf-icon.svg'

const SplashScreen = ({ message = 'Menyiapkan pengalaman virtual lab...' }) => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-forest-100 via-forest-200 to-earth-100 text-forest-800">
      <div className="flex items-center gap-4 rounded-3xl bg-white/80 px-8 py-6 shadow-xl backdrop-blur">
        <img src={leafIcon} alt="Forest Lab" className="h-12 w-12 animate-bounce" />
        <div className="space-y-1">
          <p className="text-lg font-display font-semibold">Website Virtual Lab</p>
          <p className="text-sm text-forest-700">{message}</p>
        </div>
      </div>
    </div>
  )
}

export default SplashScreen
