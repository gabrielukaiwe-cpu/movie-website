'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Drawer } from 'antd'
import { MenuOutlined, SearchOutlined, BellOutlined } from '@ant-design/icons'

const leftLinks = [
  { label: 'Home', href: '/' },
  { label: 'Genre', href: '#' },
  { label: 'Country', href: '#' },
]

const rightLinks = [
    { label: 'Movies', href: '/browse/movies' },
  { label: 'Series', href: '/browse/series' },
  { label: 'Animation', href: '/browse/animation' },
]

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
  const [open, setOpen] = useState(false)

  const linkClass = (href: string) =>
    `relative text-sm transition-colors hover:text-brand ${
      pathname === href
        ? 'text-white after:absolute after:-bottom-1.5 after:left-1/2 after:h-0.5 after:w-4 after:-translate-x-1/2 after:rounded-full after:bg-brand'
        : 'text-white/80'
    }`

  const searchBar = (
    <div className="relative w-full">
      <input
        type="search"
        placeholder="Search movies......"
        className="h-10 w-full rounded-full bg-white pl-5 pr-11 text-sm text-black outline-none placeholder:text-black/50 focus:ring-2 focus:ring-brand"
      />
      <SearchOutlined className="absolute right-4 top-1/2 -translate-y-1/2 text-black" />
    </div>
  )

  return (
    <header className="sticky top-0 z-50 bg-black/80 backdrop-blur">
      {/* Desktop */}
      <nav className="mx-auto hidden h-16 max-w-6xl items-center justify-between gap-8 px-8 xl:flex">
        <Logo />

        <div className="flex flex-1 items-center justify-center gap-8">
          <ul className="flex items-center gap-6">
            {leftLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className={linkClass(link.href)}>{link.label}</Link>
              </li>
            ))}
          </ul>

          <div className="w-full max-w-xs">{searchBar}</div>

          <ul className="flex items-center gap-6">
            {rightLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className={linkClass(link.href)}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-4">
          <Link href="#" className="text-sm text-white/80 hover:text-white">Login/Signup</Link>
          <button aria-label="Notifications" className="text-white/80 hover:text-white">
            <BellOutlined />
          </button>
        </div>
      </nav>

      {/* Mobile and tablet */}
      <div className="px-4 pb-3 xl:hidden">
        <div className="flex h-14 items-center justify-between">
          <button aria-label="Open menu" onClick={() => setOpen(true)} className="text-xl text-white">
            <MenuOutlined />
          </button>
          <Logo />
          <button aria-label="Notifications" className="text-xl text-white/80">
            <BellOutlined />
          </button>
        </div>
        {searchBar}
      </div>

      <Drawer title={<Logo />} placement="left" open={open} onClose={() => setOpen(false)}>
        <ul className="flex flex-col gap-5">
          {[...leftLinks, ...rightLinks].map((link) => (
            <li key={link.label}>
              <Link href={link.href} onClick={() => setOpen(false)} className={linkClass(link.href)}>
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="#" onClick={() => setOpen(false)} className="text-sm text-white/80">Login/Signup</Link>
          </li>
        </ul>
      </Drawer>
    </header>
  )
}