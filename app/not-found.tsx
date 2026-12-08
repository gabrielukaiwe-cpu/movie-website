import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-6xl flex-col items-center justify-center px-4 text-center">
      <p className="text-7xl font-bold text-brand">404</p>
      <h1 className="mt-4 text-2xl font-bold">This page took a wrong turn</h1>
      <p className="mt-2 max-w-md text-white/60">
        The movie or page you&apos;re looking for doesn&apos;t exist or was moved.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-md bg-brand px-6 py-3 text-sm font-semibold transition hover:bg-red-700"
      >
        Back to Home
      </Link>
    </main>
  )
}