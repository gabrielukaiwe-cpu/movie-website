// The "please wait" screen for movie and series pages.
// Same shape as DetailsView, so the page fills in smoothly instead of jumping.
export default function DetailsSkeleton() {
  const block = 'animate-pulse rounded bg-white/10'

  return (
    <main className="mx-auto max-w-6xl px-4 pb-16 pt-6 md:px-8">
      {/* Trailer box */}
      <div className="aspect-video animate-pulse rounded-xl bg-white/5" />

      <section className="mt-8 grid gap-8 lg:grid-cols-[22%_1fr]">
        {/* Poster (big screens only, like the real page) */}
        <div className={`hidden aspect-[2/3] w-full lg:block ${block}`} />

        <div>
          {/* Title + buttons */}
          <div className={`h-8 w-2/3 ${block}`} />
          <div className="mt-4 flex gap-3">
            <div className={`h-10 w-40 ${block}`} />
            <div className={`h-10 w-40 ${block}`} />
          </div>

          {/* Genre pills */}
          <div className="mt-4 flex gap-2">
            <div className={`h-6 w-24 rounded-full ${block}`} />
            <div className={`h-6 w-20 rounded-full ${block}`} />
          </div>

          {/* Story text */}
          <div className="mt-6 space-y-2">
            <div className={`h-4 w-full ${block}`} />
            <div className={`h-4 w-11/12 ${block}`} />
            <div className={`h-4 w-3/4 ${block}`} />
          </div>
        </div>
      </section>
    </main>
  )
}
