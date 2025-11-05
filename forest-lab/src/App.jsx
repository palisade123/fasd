import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import SplashScreen from './components/SplashScreen.jsx'
import { useAuth } from './context/AuthContext.jsx'
import Home from './pages/Home.jsx'
import Info from './pages/Info.jsx'
import NotFound from './pages/NotFound.jsx'
import Quiz from './pages/Quiz.jsx'
import Scoreboard from './pages/Scoreboard.jsx'

function App() {
  const { initializing } = useAuth()

  if (initializing) {
    return <SplashScreen />
  }

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="info" element={<Info />} />
        <Route
          path="quiz"
          element={
            <ProtectedRoute>
              <Quiz />
            </ProtectedRoute>
          }
        />
        <Route path="scoreboard" element={<Scoreboard />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
