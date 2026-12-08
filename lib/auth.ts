'use client'

import { useSyncExternalStore } from 'react'

export type User = { name: string; email: string }
type AuthState = { user: User | null; accounts: User[] }

const STORAGE_KEY = 'reelhub-auth'
const EMPTY: AuthState = { user: null, accounts: [] }
const listeners = new Set<() => void>()
let cache: AuthState | null = null

function read(): AuthState {
  if (cache) return cache
  try {
    cache = { ...EMPTY, ...JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') }
  } catch {
    cache = EMPTY
  }
  return cache as AuthState
}

function write(next: AuthState) {
  cache = next
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // storage blocked: still works until the page reloads
  }
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

// Demo only: passwords are validated in the form but never stored.
export function useAuth() {
  const state = useSyncExternalStore(subscribe, read, () => EMPTY)

  const signUp = (name: string, email: string) => {
    const current = read()
    const normalized = email.trim().toLowerCase()
    if (current.accounts.some((a) => a.email === normalized)) {
      return 'An account with this email already exists. Try logging in.'
    }
    const user = { name: name.trim(), email: normalized }
    write({ user, accounts: [...current.accounts, user] })
    return null
  }

  const logIn = (email: string) => {
    const current = read()
    const user = current.accounts.find((a) => a.email === email.trim().toLowerCase())
    if (!user) return 'No account found with this email. Please sign up first.'
    write({ ...current, user })
    return null
  }

  const logOut = () => write({ ...read(), user: null })

  return { user: state.user, signUp, logIn, logOut }
}