import { createContext, useContext, useEffect, useState } from 'react'

// AuthContext keeps token and mobile in memory + localStorage
const Ctx = createContext(null)

export function AuthProvider({ children }){
  const [token, setToken] = useState(() => localStorage.getItem('token') || '')
  const [mobile, setMobile] = useState(() => localStorage.getItem('mobile') || '')

  useEffect(() => { localStorage.setItem('token', token || '') }, [token])
  useEffect(() => { localStorage.setItem('mobile', mobile || '') }, [mobile])

  const login = (newToken, mobileNum) => { setToken(newToken); setMobile(mobileNum) }
  const logout = () => { setToken(''); setMobile(''); localStorage.clear() }

  return <Ctx.Provider value={{ token, mobile, login, logout }}>{children}</Ctx.Provider>
}

export const useAuth = () => useContext(Ctx)
