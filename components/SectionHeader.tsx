'use client'

import Link from 'next/link'
import { ArrowRightOutlined } from '@ant-design/icons'

export default function SectionHeader({
  title,
  href = '#',
  children,
}: {
  title: string
  href?: string
  children?: React.ReactNode
}) {
  return (
    <div className="mb-5 flex items-start justify-between gap-4 sm:items-center md:mb-6">
      <div className="flex min-w-0 flex-wrap items-center gap-3 md:gap-4">
        <h2 className="text-base font-semibold sm:text-lg md:text-xl">{title}</h2>
        {children}
      </div>
      <Link
        href={href}
        className="group flex shrink-0 items-center gap-1 text-sm text-white/60 transition hover:text-white"
      >
        View all
        <ArrowRightOutlined className="transition-transform group-hover:translate-x-1" />
      </Link>
    </div>
  )
}