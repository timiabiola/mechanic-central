import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Wrench, Calendar, MessageSquare, Clock, Shield, Star } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50">
      {/* Navigation */}
      <nav className="border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Wrench className="h-6 w-6 text-blue-600" />
              <span className="text-xl font-semibold text-slate-900">David's Mobile Mechanic</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/admin/login">
                <Button variant="ghost" size="sm" className="text-slate-600">
                  Admin
                </Button>
              </Link>
              <Link href="/book">
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                  Book Service
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-20 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto space-y-8">
            <Badge variant="secondary" className="text-sm px-4 py-1.5">
              Serving the DFW Area
            </Badge>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900">
              Professional Mobile
              <span className="block text-blue-600 mt-2">Mechanic Service</span>
            </h1>

            <p className="text-xl md:text-2xl text-slate-600 leading-relaxed">
              Expert automotive care that comes to you. Get instant AI-powered pricing,
              book in minutes, and receive service at your convenience.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link href="/book">
                <Button size="lg" className="text-lg px-8 py-6 bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-xl transition-all">
                  Get Started
                  <Calendar className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-2">
                <Clock className="mr-2 h-5 w-5" />
                See Availability
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center justify-center gap-8 pt-8 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                <span className="font-medium">4.9/5 Rating</span>
              </div>
              <Separator orientation="vertical" className="h-6" />
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-blue-600" />
                <span className="font-medium">Licensed & Insured</span>
              </div>
              <Separator orientation="vertical" className="h-6 hidden sm:block" />
              <div className="hidden sm:flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-blue-600" />
                <span className="font-medium">Same-Day Service</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Modern Service. Traditional Values.
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Combining cutting-edge technology with expert craftsmanship for an unmatched service experience.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2 hover:border-blue-200 transition-all hover:shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Wrench className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle className="text-xl">AI-Powered Pricing</CardTitle>
                <CardDescription className="text-base">
                  Get accurate, transparent quotes instantly based on your vehicle specs and service needs.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✓</span>
                    No phone calls required
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✓</span>
                    Vehicle-specific estimates
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✓</span>
                    Upfront, transparent pricing
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-blue-200 transition-all hover:shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Calendar className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle className="text-xl">Real-Time Availability</CardTitle>
                <CardDescription className="text-base">
                  See open time slots and book instantly with our live calendar integration.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✓</span>
                    Book 24/7 online
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✓</span>
                    Choose your time slot
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✓</span>
                    Instant confirmation
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-blue-200 transition-all hover:shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <MessageSquare className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle className="text-xl">SMS Notifications</CardTitle>
                <CardDescription className="text-base">
                  Stay informed with automated text updates and reminders for your service.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✓</span>
                    Booking confirmation
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✓</span>
                    24-hour reminder
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✓</span>
                    On-my-way alerts
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-br from-blue-600 to-blue-700 border-0 text-white">
            <CardHeader className="text-center space-y-4 pb-8">
              <CardTitle className="text-3xl md:text-4xl font-bold">
                Ready to Get Started?
              </CardTitle>
              <CardDescription className="text-blue-100 text-lg">
                Book your mobile mechanic service in under 3 minutes. No phone calls, no hassle.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center pb-8">
              <Link href="/book">
                <Button size="lg" variant="secondary" className="text-lg px-8 py-6 bg-white text-blue-600 hover:bg-blue-50">
                  Book Your Service Now
                  <Calendar className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center space-x-2">
              <Wrench className="h-5 w-5 text-blue-600" />
              <span className="font-semibold text-slate-900">David's Mobile Mechanic</span>
            </div>
            <p className="text-sm text-slate-600 text-center md:text-left">
              Serving Dallas, Fort Worth, and surrounding areas
            </p>
            <p className="text-sm text-slate-500">
              © 2025 All rights reserved.
            </p>
          </div>
          <Separator className="my-6" />
          <div className="text-center text-xs text-slate-500">
            Built by Enlightened Informatics Inc.
          </div>
        </div>
      </footer>
    </div>
  )
}
