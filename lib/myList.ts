'use client'

import { useSyncExternalStore } from 'react'

export type ListName = 'favourites' | 'watchLater'

export type SavedItem = {
  id: number
  type: 'movie' | 'tv'
  title: string
  posterPath: string | null
}

type Lists = Record<ListName, SavedItem[]>

const STORAGE_KEY = 'reelhub-lists'
const EMPTY: Lists = { favourites: [], watchLater: [] }
const listeners = new Set<() => void>()
let cache: Lists | null = null

function read(): Lists {
  if (cache) return cache
  try {
    cache = { ...EMPTY, ...JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') }
  } catch {
    cache = EMPTY
  }
  return cache as Lists
}

function write(next: Lists) {
  cache = next
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // storage full or blocked: the list still works until the page reloads
  }
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

const sameItem = (a: SavedItem, b: SavedItem) => a.id === b.id && a.type === b.type

export function useMyLists() {
  const lists = useSyncExternalStore(subscribe, read, () => EMPTY)

  const has = (list: ListName, item: SavedItem) => lists[list].some((i) => sameItem(i, item))

  const toggle = (list: ListName, item: SavedItem) => {
    const current = read()
    const exists = current[list].some((i) => sameItem(i, item))
    write({
      ...current,
      [list]: exists
        ? current[list].filter((i) => !sameItem(i, item))
        : [item, ...current[list]],
    })
  }

  return { lists, has, toggle }
}