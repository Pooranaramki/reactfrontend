import { useCallback, useMemo, useState } from 'react'
import { api } from './api'
import { AuthContext } from './authContext'

function getUserFromToken(token) {
  const payload = token.split('.')[1]

  if (!payload) {
    throw new Error('The server returned an invalid sign-in token.')
  }

  const normalizedPayload = payload.replace(/-/g, '+').replace(/_/g, '/')
  const decoded = JSON.parse(window.atob(normalizedPayload))
  if (decoded.exp && decoded.exp * 1000 <= Date.now()) {
    throw new Error('Your sign-in has expired. Please sign in again.')
  }

  return {
    id: decoded.sub,
    email: decoded.useremail,
    role: decoded.role,
  }
}

function readStoredSession() {
  const token = window.localStorage.getItem('token')
  if (!token) return null

  try {
    return { token, user: getUserFromToken(token) }
  } catch {
    window.localStorage.removeItem('token')
    return null
  }
}

function AuthProvider({ children }) {
  const [session, setSession] = useState(readStoredSession)

  const signIn = useCallback(async (credentials) => {
    const result = await api.login(credentials)
    const user = getUserFromToken(result.token)
    const nextSession = { token: result.token, user }

    window.localStorage.setItem('token', result.token)
    setSession(nextSession)
    return nextSession
  }, [])

  const signOut = useCallback(() => {
    window.localStorage.removeItem('token')
    setSession(null)
  }, [])

  const value = useMemo(() => ({
    ...session,
    signIn,
    signOut,
  }), [session, signIn, signOut])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export default AuthProvider
