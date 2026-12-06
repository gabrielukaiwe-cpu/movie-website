'use client'

import { AntdRegistry } from '@ant-design/nextjs-registry'
import { ConfigProvider, theme } from 'antd'

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AntdRegistry>
      <ConfigProvider
        theme={{
          algorithm: theme.darkAlgorithm,
          token: {
            colorPrimary: '#FF0000',
            fontFamily: 'var(--font-poppins)',
          },
        }}
      >
        {children}
      </ConfigProvider>
    </AntdRegistry>
  )
}