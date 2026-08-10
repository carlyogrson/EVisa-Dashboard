import { createContext, useContext, useState } from 'react'
import api from '../api/client'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('evisa_staff_user')
    return raw ? JSON.parse(raw) : null
  })

  async function login(email, password) {
    const { data } = await api.post('/auth/login', { email, password })
    if (data.role === 'Applicant') throw { response: { data: 'هذا الحساب غير مخوّل بالدخول للوحة التحكم' } }
    localStorage.setItem('evisa_staff_token', data.token)
    localStorage.setItem('evisa_staff_user', JSON.stringify(data))
    setUser(data)
    return data
  }

  function logout() {
    localStorage.removeItem('evisa_staff_token')
    localStorage.removeItem('evisa_staff_user')
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
