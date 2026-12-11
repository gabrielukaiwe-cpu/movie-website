'use client'

import {
  CheckOutlined,
  ClockCircleOutlined,
  HeartFilled,
  HeartOutlined,
} from '@ant-design/icons'
import { useMyLists, type ListName, type SavedItem } from '@/lib/myList'

const LABELS: Record<ListName, { add: string; added: string }> = {
  favourites: { add: 'Add to Favourite', added: 'Favourited' },
  watchLater: { add: 'Watch Later', added: 'In Watch Later' },
}

export default function SaveButton({
  list,
  item,
  variant = 'solid',
}: {
  list: ListName
  item: SavedItem
  variant?: 'solid' | 'outline'
}) {
  const { has, toggle } = useMyLists()
  const saved = has(list, item)
  const { add, added } = LABELS[list]

  const icon =
    list === 'favourites'
      ? saved ? <HeartFilled /> : <HeartOutlined />
      : saved ? <CheckOutlined /> : <ClockCircleOutlined />

  return (
    <button
      type="button"
      onClick={() => toggle(list, item)}
      aria-pressed={saved}
      className={`flex min-w-40 items-center justify-center gap-2 rounded-md px-4 py-2.5 text-xs font-semibold sm:px-5 sm:text-sm text-white transition ${
        variant === 'solid'
          ? 'bg-brand hover:bg-red-700'
          : `border border-brand hover:bg-brand/20 ${saved ? 'bg-brand/20' : ''}`
      }`}
    >
      {list === 'favourites' && icon}
      {saved ? added : add}
      {list === 'watchLater' && icon}
    </button>
  )
}