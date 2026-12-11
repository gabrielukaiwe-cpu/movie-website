import type { Metadata } from 'next'
import { Suspense } from 'react'
import { Poppins } from 'next/font/google'
import './globals.css'
import Providers from './providers'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
})

export const metadata: Metadata = {
  title: 'ReelHub',
  description: 'Discover trending movies and series, powered by TMDB.',
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
        <html lang="en" className={`${poppins.variable} antialiased`} suppressHydrationWarning>
            <body className="min-h-screen" suppressHydrationWarning>
        <Suspense fallback={null}>
                    <Providers>
            <Navbar />
            <div className="min-h-screen">{children}</div>
                        <Footer />
          </Providers>
        </Suspense>
      </body>
    </html>
  )
}