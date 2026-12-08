import type { Metadata } from 'next'
import MyList from '@/components/MyList'

export const metadata: Metadata = { title: 'My List | ReelHub' }

export default function MyListPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 pb-16 pt-8 md:px-8">
      <h1 className="mb-6 text-2xl font-bold md:text-3xl">My List</h1>
      <MyList />
    </main>
  )
}