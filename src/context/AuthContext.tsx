import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { AuthContext } from './auth-context'
import type { AuthState } from './auth-context'
import * as authApi from '../lib/api/auth'
import {
  getToken,
  getStoredUser,
  setToken,
  setStoredUser,
  clearToken,
  clearStoredUser,
} from '../lib/authStorage'

function loadInitialState(): AuthState {
  return {
    user: getStoredUser(),
    token: getToken(),
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>(loadInitialState)

  useEffect(() => {
    function handleUnauthorized() {
      setState({ user: null, token: null })
    }
    window.addEventListener('centsible:unauthorized', handleUnauthorized)
    return () => window.removeEventListener('centsible:unauthorized', handleUnauthorized)
  }, [])

  async function login(email: string, password: string) {
    const { user, token } = await authApi.login({ email, password })
    setToken(token)
    setStoredUser(user)
    setState({ user, token })
  }

  async function register(
    name: string,
    email: string,
    password: string,
    passwordConfirmation: string,
  ) {
    const { user, token } = await authApi.register({
      name,
      email,
      password,
      password_confirmation: passwordConfirmation,
    })
    setToken(token)
    setStoredUser(user)
    setState({ user, token })
  }

  async function logout() {
    await authApi.logout().catch(() => {})
    clearToken()
    clearStoredUser()
    setState({ user: null, token: null })
  }

  return (
    <AuthContext.Provider value={{ ...state, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
