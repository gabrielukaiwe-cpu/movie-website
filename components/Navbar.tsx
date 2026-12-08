'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useState } from 'react'
import { Avatar, Drawer, Dropdown } from 'antd'
import { DownOutlined, HeartOutlined, MenuOutlined, SearchOutlined } from '@ant-design/icons'
import AuthModal from '@/components/AuthModal'
import NotificationBell from '@/components/NotificationBell'
import { useAuth } from '@/lib/auth'
import { COUNTRIES, GENRES } from '@/lib/constants'

const browseLinks = [
  { label: 'Movies', href: '/browse/movies' },
  { label: 'Series', href: '/browse/series' },
  { label: 'Animation', href: '/browse/animation' },
]

const menuStyle = { maxHeight: 360, overflowY: 'auto' as const, overflowX: 'hidden' as const }

function Logo() {
  return (
    <Link href="/" className="text-2xl font-bold tracking-tight">
      <span className="text-brand">Reel</span>
      <span className="text-white">Hub</span>
    </Link>
  )
}

export default function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const { user, logOut } = useAuth()
  const [open, setOpen] = useState(false)
  const [authMode, setAuthMode] = useState<'login' | 'signup' | null>(null)

  const firstName = user?.name.split(' ')[0]

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

  const linkClass = (active: boolean) =>
    `relative flex items-center gap-1 text-sm transition-colors hover:text-brand ${
      active
        ? 'text-white after:absolute after:-bottom-1.5 after:left-1/2 after:h-0.5 after:w-4 after:-translate-x-1/2 after:rounded-full after:bg-brand'
        : 'text-white/80'
    }`

  const genreMenu = {
    items: GENRES.map((g) => ({ key: String(g.id), label: g.name })),
    onClick: ({ key }: { key: string }) => router.push(`/genre/${key}`),
    style: menuStyle,
  }

  const countryMenu = {
    items: COUNTRIES.map((c) => ({ key: c.code.toLowerCase(), label: c.name })),
    onClick: ({ key }: { key: string }) => router.push(`/country/${key}`),
    style: menuStyle,
  }

  const accountMenu = {
    items: [
      { key: 'my-list', label: 'My List' },
      { key: 'logout', label: 'Log out', danger: true },
    ],
    onClick: ({ key }: { key: string }) => (key === 'logout' ? logOut() : router.push('/my-list')),
  }

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const q = new FormData(e.currentTarget).get('q')?.toString().trim()
    if (!q) return
    setOpen(false)
    router.push(`/search?q=${encodeURIComponent(q)}`)
  }

  const openAuth = () => {
    setOpen(false)
    setAuthMode('login')
  }

  const searchBar = (
    <form onSubmit={handleSearch} role="search" className="relative w-full">
      <input
        name="q"
        type="search"
        placeholder="Search movies......"
        aria-label="Search movies and series"
        className="h-10 w-full rounded-full bg-white pl-5 pr-11 text-sm text-black outline-none placeholder:text-black/50 focus:ring-2 focus:ring-brand"
      />
      <button
        type="submit"
        aria-label="Search"
        className="absolute right-4 top-1/2 -translate-y-1/2 text-black"
      >
        <SearchOutlined />
      </button>
    </form>
  )

  const chipClass =
    'rounded-full border border-white/15 px-3 py-1 text-xs text-white/80 transition hover:border-brand hover:text-white'

  return (
    <header className="sticky top-0 z-50 bg-black/80 backdrop-blur">
      {/* Desktop */}
      <nav className="mx-auto hidden h-16 max-w-6xl items-center justify-between gap-8 px-8 xl:flex">
        <Logo />

        <div className="flex flex-1 items-center justify-center gap-8">
          <ul className="flex items-center gap-6">
            <li>
              <Link href="/" className={linkClass(isActive('/'))}>Home</Link>
            </li>
            <li>
              <Dropdown menu={genreMenu}>
                <button className={linkClass(isActive('/genre'))}>
                  Genre <DownOutlined className="text-[10px]" />
                </button>
              </Dropdown>
            </li>
            <li>
              <Dropdown menu={countryMenu}>
                <button className={linkClass(isActive('/country'))}>
                  Country <DownOutlined className="text-[10px]" />
                </button>
              </Dropdown>
            </li>
          </ul>

          <div className="w-full max-w-xs">{searchBar}</div>

          <ul className="flex items-center gap-6">
            {browseLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className={linkClass(isActive(link.href))}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-6">
          <Link href="/my-list" className={linkClass(isActive('/my-list'))}>
            <HeartOutlined /> My List
          </Link>

          {user ? (
            <Dropdown menu={accountMenu} placement="bottomRight">
              <button className="flex items-center gap-2 text-sm text-white/80 transition hover:text-white">
                <Avatar size={28} style={{ backgroundColor: '#FF0000' }}>
                  {user.name[0].toUpperCase()}
                </Avatar>
                Hi, {firstName}
                <DownOutlined className="text-[10px]" />
              </button>
            </Dropdown>
          ) : (
            <button
              type="button"
              onClick={openAuth}
              className="text-sm text-white/80 transition hover:text-white"
            >
              Login/Signup
            </button>
          )}

          <NotificationBell />
        </div>
      </nav>

      {/* Mobile and tablet */}
      <div className="px-4 pb-3 xl:hidden">
        <div className="flex h-14 items-center justify-between">
          <button aria-label="Open menu" onClick={() => setOpen(true)} className="text-xl text-white">
            <MenuOutlined />
          </button>
          <Logo />
          <NotificationBell />
        </div>
        {searchBar}
      </div>

      <Drawer title={<Logo />} placement="left" open={open} onClose={() => setOpen(false)}>
        {user && (
          <div className="mb-6 flex items-center gap-3">
            <Avatar size={40} style={{ backgroundColor: '#FF0000' }}>
              {user.name[0].toUpperCase()}
            </Avatar>
            <div>
              <p className="text-sm font-medium">Hi, {firstName}</p>
              <p className="text-xs text-white/50">{user.email}</p>
            </div>
          </div>
        )}

        <ul className="flex flex-col gap-5">
          <li>
            <Link href="/" onClick={() => setOpen(false)} className={linkClass(isActive('/'))}>
              Home
            </Link>
          </li>
          {browseLinks.map((link) => (
            <li key={link.label}>
              <Link href={link.href} onClick={() => setOpen(false)} className={linkClass(isActive(link.href))}>
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/my-list" onClick={() => setOpen(false)} className={linkClass(isActive('/my-list'))}>
              <HeartOutlined /> My List
            </Link>
          </li>
          <li>
            {user ? (
              <button
                type="button"
                onClick={() => {
                  logOut()
                  setOpen(false)
                }}
                className="text-sm text-brand"
              >
                Log out
              </button>
            ) : (
              <button type="button" onClick={openAuth} className="text-sm text-white/80">
                Login/Signup
              </button>
            )}
          </li>
        </ul>

        <p className="mb-3 mt-8 text-xs uppercase tracking-wider text-white/40">Genres</p>
        <div className="flex flex-wrap gap-2">
          {GENRES.map((g) => (
            <Link key={g.id} href={`/genre/${g.id}`} onClick={() => setOpen(false)} className={chipClass}>
              {g.name}
            </Link>
          ))}
        </div>

        <p className="mb-3 mt-8 text-xs uppercase tracking-wider text-white/40">Countries</p>
        <div className="flex flex-wrap gap-2">
          {COUNTRIES.map((c) => (
            <Link
              key={c.code}
              href={`/country/${c.code.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className={chipClass}
            >
              {c.name}
            </Link>
          ))}
        </div>
      </Drawer>

      <AuthModal
        open={authMode !== null}
        mode={authMode ?? 'login'}
        onModeChange={setAuthMode}
        onClose={() => setAuthMode(null)}
      />
    </header>
  )
}