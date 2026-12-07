'use client'

import { Pagination } from 'antd'
import { usePathname, useRouter } from 'next/navigation'

export default function BrowsePagination({
  current,
  totalPages,
}: {
  current: number
  totalPages: number
}) {
  const router = useRouter()
  const pathname = usePathname()

  return (
    <div className="mt-10 flex justify-center">
      <Pagination
        current={current}
        total={totalPages * 20}
        pageSize={20}
        showSizeChanger={false}
        onChange={(page) => {
          router.push(`${pathname}?page=${page}`)
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }}
      />
    </div>
  )
}