# Mechanic Central

> **AI-Powered Mobile Mechanic Booking Platform**

A streamlined, mobile-first booking application for David's Mobile Mechanic Services in the DFW area, featuring AI-powered pricing quotes, real-time calendar integration, and automated SMS notifications.

---

## ✨ Key Features

- 🤖 **AI-Powered Pricing** - OpenAI generates accurate quotes from markdown pricing matrix
- 📅 **Real-Time Calendar** - Google Calendar integration prevents double-bookings
- 📱 **SMS Notifications** - Twilio alerts for customers and admins
- ⚡ **Context 7 MCP** - Persistent booking state across sessions
- 🎨 **Modern UI** - Shadcn/ui components with Tailwind CSS
- 🔒 **Type-Safe** - Full TypeScript with Zod validation
- ♿ **Accessible** - WCAG 2.1 AA compliant
- 📊 **Analytics Dashboard** - Track bookings, revenue, and performance

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Supabase account
- OpenAI API key
- Google Calendar API credentials
- Twilio account (for SMS)

### Installation

```bash
# Clone the repository
cd /Users/timiabiola/Documents/Apps/mechanic-central

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Edit .env.local with your API keys
# (See .env.example for required variables)

# Set up Supabase
npx supabase init
npx supabase start
npx supabase db push

# Seed database with initial data
npm run seed

# Start development server
npm run dev
```

Open [http://localhost:3001](http://localhost:3001) in your browser.

---

## 📁 Project Structure

```
/mechanic-central
  /docs                    # Documentation
    PRD.md                 # Product Requirements Document
    pricing-matrix.md      # AI pricing source
  /src
    /app                   # Next.js App Router
      /(customer)          # Customer-facing pages
      /(admin)             # Admin dashboard
      /api                 # API routes
    /components            # React components
    /lib                   # Utilities and integrations
    /types                 # TypeScript types
    /hooks                 # Custom React hooks
    /context               # Context providers
  /config
    pricing-matrix.md      # Pricing matrix for AI
  /tests                   # Test suites
```

---

## 🧠 AI Pricing Engine

The app uses OpenAI (GPT-4) to generate accurate pricing quotes based on a markdown pricing matrix (`/config/pricing-matrix.md`).

### How It Works

1. Customer selects vehicle and services
2. AI reads pricing matrix and applies relevant modifiers
3. Returns detailed quote with explanations
4. Fallback to rule-based pricing if AI fails

### Updating Pricing

Simply edit `/config/pricing-matrix.md` - no code changes needed! The AI automatically uses the updated pricing.

---

## 🔧 Tech Stack

### Frontend
- **Next.js 14+** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Shadcn/ui** - Accessible component library
- **React Hook Form** - Form management
- **Zod** - Runtime validation

### Backend
- **Supabase** - PostgreSQL database + Auth + Realtime
- **OpenAI API** - AI-powered pricing quotes
- **Google Calendar API** - Availability sync
- **Twilio** - SMS notifications
- **NextAuth.js** - Admin authentication

### Deployment
- **Vercel** - Hosting and edge functions
- **Supabase Cloud** - Managed database

---

## 🧪 Testing

```bash
# Run all tests
npm test

# Unit tests
npm run test:unit

# Integration tests
npm run test:integration

# E2E tests
npm run test:e2e

# Coverage report
npm run test:coverage
```

---

## 📊 Environment Variables

See `.env.example` for all required environment variables. Key integrations:

- **Supabase**: Database and authentication
- **OpenAI**: AI pricing quotes
- **Google Calendar**: Real-time availability
- **Twilio**: SMS notifications
- **Google Places**: Address autocomplete

---

## 🚢 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy to production
vercel --prod

# Set environment variables in Vercel dashboard
```

### Manual Deployment

1. Build the application: `npm run build`
2. Start production server: `npm start`
3. Configure environment variables on your hosting platform

---

## 📈 Success Metrics (Goals)

- **50%+ reduction** in pricing phone calls
- **30%+ increase** in qualified bookings
- **< 3 minutes** average booking time
- **Zero** double-bookings via calendar sync

---

## 🗺️ Roadmap

### Phase 1: MVP (Current)
- ✅ AI-powered pricing
- ✅ Real-time calendar integration
- ✅ SMS notifications
- ✅ Customer booking flow
- ✅ Admin dashboard

### Phase 2: Enhancements
- 🔲 Customer accounts
- 🔲 Payment processing (Stripe)
- 🔲 In-app messaging
- 🔲 Review system

### Phase 3: Scale
- 🔲 Multi-location support
- 🔲 White-label capability
- 🔲 Native mobile apps
- 🔲 Inventory tracking

---

## 📝 Documentation

- **PRD**: Full product requirements → `/docs/PRD.md`
- **CLAUDE.md**: Development guide → `/CLAUDE.md`
- **Pricing Matrix**: AI pricing source → `/config/pricing-matrix.md`

---

## 🤝 Contributing

This is a private project for David's Mobile Mechanic Services. For bugs or feature requests, contact Timi Abiola at Enlightened Informatics.

---

## 📄 License

Proprietary - Enlightened Informatics Inc.

---

## 🙏 Acknowledgments

- **Client**: David - Mobile Mechanic Services
- **Developer**: Timi Abiola, Enlightened Informatics Inc.
- **AI Integration**: OpenAI GPT-4
- **Infrastructure**: Vercel, Supabase, Twilio

---

**Built with ❤️ in Dallas, TX**
