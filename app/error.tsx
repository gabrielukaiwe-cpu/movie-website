'use client'

import Link from 'next/link'

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-6xl flex-col items-center justify-center px-4 text-center">
      <p className="text-5xl">🎬</p>
      <h1 className="mt-4 text-2xl font-bold">Something went wrong</h1>
      <p className="mt-2 max-w-md text-white/60">
        We couldn&apos;t load this page. Check your connection and try again.
      </p>
      <div className="mt-8 flex gap-3">
        <button
          onClick={reset}
          className="rounded-md bg-brand px-6 py-3 text-sm font-semibold transition hover:bg-red-700"
        >
          Try again
        </button>
        <Link
          href="/"
          className="rounded-md border border-brand px-6 py-3 text-sm font-semibold transition hover:bg-brand/20"
        >
          Back to Home
        </Link>
      </div>
    </main>
  )
}