import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { DataInitializer } from '@/components/DataInitializer'

const inter = Inter({ subsets: ['latin'] })

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#2563EB',
}

export const metadata: Metadata = {
  title: 'Mechanic Central - Mobile Mechanic Booking',
  description: 'Book your mobile mechanic in under 3 minutes. AI-powered pricing, real-time availability, instant confirmation.',
  keywords: ['mobile mechanic', 'car repair', 'DFW', 'Dallas', 'Fort Worth', 'auto service'],
  authors: [{ name: 'Enlightened Informatics Inc.' }],
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Mechanic Central',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <DataInitializer />
        {children}
      </body>
    </html>
  )
}
