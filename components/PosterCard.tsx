'use client'

import Image from 'next/image'
import Link from 'next/link'
import { FieldTimeOutlined } from '@ant-design/icons'
import { IMAGE_URL } from '@/lib/constants'

type PosterCardProps = {
  href: string
  title: string
  posterPath: string | null
  badge: string
  meta: string
  showClock?: boolean
  corner?: string
}

export default function PosterCard({
  href,
  title,
  posterPath,
  badge,
  meta,
  showClock = false,
  corner,
}: PosterCardProps) {
  return (
    <Link href={href} className="group block">
      <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-white/5">
        {posterPath && (
          <Image
            src={`${IMAGE_URL}/w342${posterPath}`}
            alt={title}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        {corner && (
          <span className="absolute left-3 top-3 rounded bg-brand px-1.5 py-0.5 text-[10px] font-semibold">
            {corner}
          </span>
        )}
      </div>

      <div className="mt-3 flex flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
        <h3 className="w-full truncate text-xs font-medium sm:w-auto md:text-sm">{title}</h3>
        <div className="flex shrink-0 items-center gap-1.5 text-[10px]">
          <span className="rounded bg-brand px-1.5 py-0.5 font-semibold">{badge}</span>
          <span className="flex items-center gap-1 rounded border border-brand px-1.5 py-0.5">
            {showClock && <FieldTimeOutlined />}
            {meta}
          </span>
        </div>
      </div>
    </Link>
  )
}