'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { Avatar, Drawer, Dropdown } from 'antd'
import {
  CloseOutlined,
  DownOutlined,
  HeartOutlined,
  MenuOutlined,
  SearchOutlined,
} from '@ant-design/icons'
import AuthModal from '@/components/AuthModal'
import NotificationBell from '@/components/NotificationBell'
import { useAuth } from '@/lib/auth'
import { GENRES } from '@/lib/constants'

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
  const [searchOpen, setSearchOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)

  // While search is open: a click outside the navbar, or the Esc key, closes it
  useEffect(() => {
    if (!searchOpen) return
    const onClick = (e: MouseEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setSearchOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchOpen(false)
    }
    // put the cursor in whichever search box is visible (desktop or phone)
    const boxes = headerRef.current?.querySelectorAll<HTMLInputElement>('input[name="q"]') ?? []
    Array.from(boxes).find((box) => box.offsetParent !== null)?.focus()
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [searchOpen])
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
    setSearchOpen(false)
    router.push(`/search?q=${encodeURIComponent(q)}`)
  }

  const openAuth = () => {
    setOpen(false)
    setAuthMode('login')
  }

  // The 🔍 icon. Click it to open the search box, click again to close it.
  const searchToggle = (
    <button
      type="button"
      aria-label={searchOpen ? 'Close search' : 'Open search'}
      aria-expanded={searchOpen}
      onClick={() => setSearchOpen((v) => !v)}
      className="text-lg text-white/80 transition hover:text-white"
    >
      {searchOpen ? <CloseOutlined /> : <SearchOutlined />}
    </button>
  )

  // The search box itself. Only shows when searchOpen is true.
  const searchBar = (
    <form onSubmit={handleSearch} role="search" className="relative w-full">
      <input
        name="q"
        type="search"
        placeholder="Search movies"
        aria-label="Search movies and series"
        onKeyDown={(e) => e.key === 'Escape' && setSearchOpen(false)}
        className="h-10 w-full rounded-full border border-white/15 bg-neutral-900/90 pl-4 pr-10 text-sm text-white outline-none backdrop-blur-md placeholder:text-white/50 focus:border-brand"
      />
      <button
        type="submit"
        aria-label="Search"
        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/70 hover:text-white"
      >
        <SearchOutlined />
      </button>
    </form>
  )

  const chipClass =
    'rounded-full border border-white/15 px-3 py-1 text-xs text-white/80 transition hover:border-brand hover:text-white'

  return (
    <header ref={headerRef} className="sticky top-0 z-50 bg-black/80 backdrop-blur">
      {/* Desktop */}
      {/* 3 columns: logo | links | icons. The links sit in the exact middle
          whenever there is room, and only slide left if the icons need the space. */}
      <nav className="page-container hidden h-16 grid-cols-[1fr_auto_1fr] items-center gap-8 xl:grid">
        <div className="justify-self-start">
          <Logo />
        </div>

        <ul className="flex items-center gap-7">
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
          {browseLinks.map((link) => (
            <li key={link.label}>
              <Link href={link.href} className={linkClass(isActive(link.href))}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-5 justify-self-end whitespace-nowrap">
          {/* Search box: its space is ALWAYS saved (w-44), it is just invisible when closed.
              So opening it never moves or covers anything in the navbar. */}
          <div className="flex items-center gap-3">
            <div
              aria-hidden={!searchOpen}
              className={`w-44 transition duration-200 ${
                searchOpen ? 'translate-x-0 opacity-100' : 'pointer-events-none translate-x-2 opacity-0'
              }`}
            >
              {searchOpen && searchBar}
            </div>
            {searchToggle}
          </div>

          {!user && (
            <Link href="/my-list" className={linkClass(isActive('/my-list'))}>
              <HeartOutlined /> My List
            </Link>
          )}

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
      <div className="page-container xl:hidden">
        <div className="flex h-14 items-center justify-between">
          <div className="flex items-center gap-3">
            <button aria-label="Open menu" onClick={() => setOpen(true)} className="text-xl text-white">
              <MenuOutlined />
            </button>
            <Logo />
          </div>
          <div className="flex items-center gap-4">
            {searchToggle}
            <NotificationBell />
          </div>
        </div>
      </div>

      {/* Phones/tablets only: search drops down just below the navbar */}
      {searchOpen && (
        <div className="absolute inset-x-0 top-full border-b xl:hidden border-white/10 bg-black/85 py-3 backdrop-blur-md motion-safe:animate-slide-down">
          <div className="page-container">
            <div className="mx-auto w-full md:w-1/2">{searchBar}</div>
          </div>
        </div>
      )}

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
            <Link href="/" onClick={() => setOpen(false)} className={`w-fit ${linkClass(isActive('/'))}`}>
              Home
            </Link>
          </li>
          {browseLinks.map((link) => (
            <li key={link.label}>
              <Link href={link.href} onClick={() => setOpen(false)} className={`w-fit ${linkClass(isActive(link.href))}`}>
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/my-list" onClick={() => setOpen(false)} className={`w-fit ${linkClass(isActive('/my-list'))}`}>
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
