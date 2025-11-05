import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth'
import { auth } from '../firebase/config.js'

const AuthContext = createContext(undefined)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [initializing, setInitializing] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      (firebaseUser) => {
        setUser(firebaseUser)
        setInitializing(false)
      },
      (err) => {
        console.error('onAuthStateChanged error', err)
        setError(err)
        setInitializing(false)
      },
    )

    return unsubscribe
  }, [])

  const login = useCallback(async () => {
    try {
      setError(null)
      const provider = new GoogleAuthProvider()
      await signInWithPopup(auth, provider)
    } catch (err) {
      console.error('Login error', err)
      setError(err)
      throw err
    }
  }, [])

  const logout = useCallback(async () => {
    try {
      setError(null)
      await signOut(auth)
    } catch (err) {
      console.error('Logout error', err)
      setError(err)
      throw err
    }
  }, [])

  const value = useMemo(
    () => ({
      user,
      initializing,
      error,
      login,
      logout,
      isAuthenticated: Boolean(user),
    }),
    [user, initializing, error, login, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
