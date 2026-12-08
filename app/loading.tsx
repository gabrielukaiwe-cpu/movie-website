export default function Loading() {
  return (
    <main className="mx-auto max-w-6xl px-4 pb-16 pt-8 md:px-8">
      <div className="mb-6 h-8 w-48 animate-pulse rounded bg-white/10" />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i}>
            <div className="aspect-[3/4] animate-pulse rounded-lg bg-white/10" />
            <div className="mt-2 h-4 w-3/4 animate-pulse rounded bg-white/10" />
          </div>
        ))}
      </div>
    </main>
  )
}