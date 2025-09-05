import { createContext, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api'

export const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(undefined)
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      setUser(null)
      return
    }
    api('/auth/me', { method: 'GET' })
      .then(res => res.ok ? res.json() : Promise.reject())
      .then(u => setUser(u))
      .catch(() => {
        localStorage.removeItem('token')
        setUser(null)
        navigate('/login', { replace: true })
      })
  }, [navigate])

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  )
}

