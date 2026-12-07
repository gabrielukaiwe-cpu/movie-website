import Link from 'next/link'

const links = [
  { label: 'Home', href: '/' },
  { label: 'Movies', href: '#' },
  { label: 'Series', href: '#' },
  { label: 'Animation', href: '#' },
]

export default function Footer() {
  return (
    <footer className="mt-8 border-t border-white/10">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-3 md:px-8">
        <div>
          <Link href="/" className="text-2xl font-bold tracking-tight">
            <span className="text-brand">Reel</span>Hub
          </Link>
          <p className="mt-3 max-w-xs text-sm text-white/60">
            Discover trending movies and series, new releases and recommendations, all in one place.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold">Browse</h3>
          <ul className="space-y-2 text-sm text-white/60">
            {links.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="transition hover:text-brand">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold">Data source</h3>
          <p className="text-sm text-white/60">
            Movie and TV data and images from{' '}
            <a
              href="https://www.themoviedb.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white underline-offset-4 transition hover:text-brand hover:underline"
            >
              TMDB
            </a>
            .
          </p>
          <p className="mt-2 text-xs text-white/40">
            This product uses the TMDB API but is not endorsed or certified by TMDB.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-white/40 md:px-8">
          © ReelHub. Built by Gabriel Ukaiwe with Next.js, Tailwind and Ant Design.
        </p>
      </div>
    </footer>
  )
}