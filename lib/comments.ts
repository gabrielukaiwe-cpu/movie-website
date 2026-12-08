'use client'

import { useSyncExternalStore } from 'react'

export type Comment = {
  id: string
  name: string
  text: string
  date: string
  likes: number
  dislikes: number
  vote: 'like' | 'dislike' | null
  replies: Comment[]
}

const EMPTY: Comment[] = []
const cache = new Map<string, Comment[]>()
const listeners = new Set<() => void>()

function read(key: string): Comment[] {
  const cached = cache.get(key)
  if (cached) return cached
  let value: Comment[] = EMPTY
  try {
    value = JSON.parse(localStorage.getItem(key) ?? '[]')
  } catch {
    value = EMPTY
  }
  cache.set(key, value)
  return value
}

function write(key: string, next: Comment[]) {
  cache.set(key, next)
  try {
    localStorage.setItem(key, JSON.stringify(next))
  } catch {
    // storage blocked: comments still work until the page reloads
  }
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function useComments(key: string) {
  const comments = useSyncExternalStore(subscribe, () => read(key), () => EMPTY)
  const save = (next: Comment[]) => write(key, next)
  return { comments, save }
}