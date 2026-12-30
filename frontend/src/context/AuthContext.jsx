import { createContext, useContext, useState } from 'react'
import { jwtDecode } from 'jwt-decode'

const AuthContext = createContext()

// Read the token and return the user inside it (id, username, email, role),
// or null if there is no token / it is broken / it has expired.
const getUserFromToken = () => {
  const token = localStorage.getItem('token')
  if (!token) return null

  try {
    const decoded = jwtDecode(token)
    if (decoded.exp * 1000 < Date.now()) {
      localStorage.removeItem('token')
      return null
    }
    return decoded
  } catch {
    localStorage.removeItem('token')
    return null
  }
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getUserFromToken)

  const isAuthenticated = user !== null

  const login = () => setUser(getUserFromToken())

  const logout = () => {
    localStorage.removeItem('token')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)