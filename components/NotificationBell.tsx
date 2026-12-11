'use client'

import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useQuery } from '@tanstack/react-query'
import { Badge, Dropdown, type MenuProps } from 'antd'
import { BellOutlined } from '@ant-design/icons'
import { IMAGE_URL } from '@/lib/constants'
import { formatLongDate } from '@/lib/format'

type Notice = { id: number; title: string; date: string; posterPath: string | null }

export default function NotificationBell() {
  const router = useRouter()

  const { data = [] } = useQuery({
    queryKey: ['notifications'],
    queryFn: async (): Promise<Notice[]> => {
      const res = await fetch('/api/notifications')
      if (!res.ok) throw new Error('Failed to load notifications')
      return res.json()
    },
    staleTime: 10 * 60 * 1000,
  })

  const items: MenuProps['items'] = data.length
    ? [
        {
          key: 'group',
          type: 'group',
          label: 'New in cinemas',
          children: data.map((n) => ({
            key: String(n.id),
            label: (
              <div className="flex items-center gap-3 py-1">
                <div className="relative h-12 w-8 shrink-0 overflow-hidden rounded bg-white/10">
                  {n.posterPath && (
                    <Image
                      src={`${IMAGE_URL}/w92${n.posterPath}`}
                      alt=""
                      fill
                      sizes="32px"
                      className="object-cover"
                    />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm">{n.title}</p>
                  <p className="text-xs opacity-60">{n.date ? formatLongDate(n.date) : ''}</p>
                </div>
              </div>
            ),
          })),
        },
      ]
    : [{ key: 'empty', label: 'No new releases right now', disabled: true }]

  return (
    <Dropdown
      trigger={['click']}
      placement="bottomRight"
      menu={{
        items,
        onClick: ({ key }) => {
          if (key !== 'empty') router.push(`/movie/${key}`)
        },
        style: { width: '85vw', maxWidth: 320, maxHeight: '60vh', overflowY: 'auto', overflowX: 'hidden' },
      }}
    >
      <button type="button" aria-label="Notifications" className="flex items-center">
        <Badge dot={data.length > 0} color="#FF0000">
          <BellOutlined className="text-lg text-white/80 transition hover:text-white" />
        </Badge>
      </button>
    </Dropdown>
  )
}