import { Wrench } from 'lucide-react'
import Link from 'next/link'
import { BookingProvider } from '@/context/BookingContext'

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <BookingProvider>
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
        {/* Customer Navigation */}
        <nav className="border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <Link href="/" className="flex items-center space-x-2">
                <Wrench className="h-6 w-6 text-blue-600" />
                <span className="text-xl font-semibold text-slate-900">David's Mobile Mechanic</span>
              </Link>
              <div className="text-sm text-slate-600">
                Need help? <a href="tel:+15551234567" className="text-blue-600 hover:text-blue-700 font-medium">(555) 123-4567</a>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="pb-16">
          {children}
        </main>

        {/* Footer */}
        <footer className="border-t bg-slate-50 py-8 px-4 text-center text-sm text-slate-600">
          <p>© 2025 David's Mobile Mechanic - Licensed & Insured</p>
          <p className="mt-2 text-xs text-slate-500">Serving the DFW Area with Pride</p>
        </footer>
      </div>
    </BookingProvider>
  )
}
