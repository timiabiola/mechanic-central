# Claude Code Configuration - Mechanic Central

## Project Overview

**Mechanic Central** is a mobile-first booking application for David's Mobile Mechanic Services in the DFW area. The app uses AI-powered pricing (OpenAI), real-time calendar integration (Google Calendar), and SMS notifications (Twilio) to streamline the booking process and reduce pricing phone calls by 50%+.

---

## Technology Stack

### Frontend
- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript 5+ (strict mode)
- **Styling:** Tailwind CSS 3+
- **Components:** Shadcn/ui
- **Forms:** React Hook Form + Zod validation
- **State Management:** React Context + Zustand

### Backend
- **Database:** Supabase (PostgreSQL)
- **Authentication:** NextAuth.js v5
- **AI Integration:** OpenAI API (GPT-4 for pricing quotes)
- **Calendar:** Google Calendar API
- **SMS:** Twilio Programmable SMS
- **Hosting:** Vercel

### Key Integrations
1. **OpenAI API** - AI-powered pricing from markdown pricing matrix
2. **Google Calendar API** - Real-time availability and booking sync
3. **Twilio SMS API** - Customer and admin notifications
4. **Google Places API** - Address autocomplete

---

## Project Structure

```
/mechanic-central
  /docs
    PRD.md                          # Product requirements document
    pricing-matrix.md               # David's pricing matrix (AI source)
    API.md                          # API documentation
  /src
    /app
      /(customer)
        /page.tsx                   # Landing page
        /book
          /page.tsx                 # Vehicle selection
          /services/page.tsx        # Service selection
          /schedule/page.tsx        # Date/time picker
          /details/page.tsx         # Customer info
          /review/page.tsx          # Booking review
          /confirmation/[id]/page.tsx
      /(admin)
        /dashboard
          /page.tsx                 # Dashboard overview
          /bookings/page.tsx        # Booking management
          /services/page.tsx        # Service management
          /calendar/page.tsx        # Calendar settings
          /analytics/page.tsx       # Analytics
          /settings/page.tsx        # Settings
        /login/page.tsx
      /api
        /ai
          /quote/route.ts           # OpenAI pricing quote generation
        /bookings/route.ts
        /services/route.ts
        /availability/route.ts      # Google Calendar
        /notifications/route.ts     # Twilio SMS
    /components
      /ui                           # Shadcn components
      /customer                     # Customer-facing components
      /admin                        # Admin components
      /shared                       # Shared components
    /lib
      /supabase                     # Supabase client
      /openai                       # OpenAI client for pricing
      /google-calendar              # Google Calendar API
      /twilio                       # Twilio SMS
      /validators                   # Zod schemas
      /utils                        # Utilities
    /types
      /database.types.ts
      /booking.types.ts
      /pricing.types.ts
    /hooks
      /useBooking.ts
      /usePricingQuote.ts           # OpenAI pricing hook
      /useCalendar.ts
    /context
      /BookingContext.tsx           # Context 7 MCP
  /config
    /pricing-matrix.md              # Pricing source for AI
  /scripts
    /seed-services.ts               # Seed database
  /tests
    /e2e
    /integration
    /unit
  .env.local
  .env.example
  next.config.js
  tailwind.config.ts
  tsconfig.json
  package.json
```

---

## AI Pricing Engine Architecture

### How It Works

1. **Customer Input:** Vehicle details + selected services
2. **AI Processing:** OpenAI reads pricing-matrix.md and generates custom quote
3. **Output:** Detailed price breakdown with explanations

### OpenAI Integration

```typescript
// lib/openai/pricing-quote.ts
import OpenAI from 'openai';
import fs from 'fs';
import path from 'path';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

export async function generatePricingQuote(input: {
  vehicle: {
    year: number;
    make: string;
    model: string;
    engine: string;
  };
  services: string[];
  location: {
    county: string;
  };
  isUrgent: boolean;
}) {
  // Load pricing matrix
  const pricingMatrix = fs.readFileSync(
    path.join(process.cwd(), 'config', 'pricing-matrix.md'),
    'utf-8'
  );

  const prompt = `You are a pricing assistant for David's Mobile Mechanic.

PRICING MATRIX:
${pricingMatrix}

CUSTOMER REQUEST:
- Vehicle: ${input.vehicle.year} ${input.vehicle.make} ${input.vehicle.model} (${input.vehicle.engine})
- Services: ${input.services.join(', ')}
- Location: ${input.location.county} County
- Urgent: ${input.isUrgent ? 'Yes' : 'No'}

Generate a detailed price quote in JSON format:
{
  "services": [
    {
      "name": "Service Name",
      "basePrice": 100,
      "modifiers": [
        {"reason": "V6 engine", "amount": 10}
      ],
      "subtotal": 110
    }
  ],
  "travelFee": 0,
  "urgentFee": 0,
  "total": 110,
  "explanation": "Brief explanation of pricing",
  "estimatedDuration": "1-2 hours"
}`;

  const response = await openai.chat.completions.create({
    model: 'gpt-4-turbo-preview',
    messages: [
      {
        role: 'system',
        content: 'You are a helpful pricing calculator for a mobile mechanic service. Always provide accurate quotes based on the pricing matrix.'
      },
      {
        role: 'user',
        content: prompt
      }
    ],
    response_format: { type: 'json_object' },
    temperature: 0.3, // Lower temperature for consistency
  });

  const quote = JSON.parse(response.choices[0].message.content!);

  return quote;
}
```

### Fallback Strategy

```typescript
// lib/pricing/fallback.ts
export function calculateFallbackPrice(input: PricingInput): PricingQuote {
  // If OpenAI fails, use rule-based pricing
  // This ensures the app always provides a quote

  const basePrice = getServiceBasePrice(input.services[0]);
  const modifiers = applyVehicleModifiers(basePrice, input.vehicle);

  return {
    services: [{
      name: input.services[0],
      basePrice,
      modifiers,
      subtotal: basePrice + modifiers.reduce((sum, m) => sum + m.amount, 0)
    }],
    total: basePrice,
    explanation: "Estimated pricing - call for exact quote",
    isFallback: true
  };
}
```

---

## Development Workflow

### Setup Commands

```bash
# Clone and install
cd /Users/timiabiola/Documents/Apps/mechanic-central
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with API keys

# Set up Supabase
npx supabase init
npx supabase start
npx supabase db push

# Seed database
npm run seed

# Start development
npm run dev
```

### Environment Variables

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# OpenAI (for AI pricing quotes)
OPENAI_API_KEY=

# Google Calendar
GOOGLE_CLIENT_EMAIL=
GOOGLE_PRIVATE_KEY=
GOOGLE_CALENDAR_ID=

# Twilio
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_PHONE_NUMBER=

# Google Places
NEXT_PUBLIC_GOOGLE_PLACES_API_KEY=

# NextAuth
NEXTAUTH_URL=
NEXTAUTH_SECRET=

# Business
BUSINESS_PHONE=
BUSINESS_NAME=
NEXT_PUBLIC_BASE_URL=
```

---

## Code Style & Best Practices

### TypeScript
- Strict mode enabled
- No implicit any
- Interfaces over types for objects
- Zod for runtime validation

### Components
- Functional components with hooks
- Shadcn/ui for UI primitives
- One component per file
- Props interfaces exported

### Naming Conventions
- Components: PascalCase (BookingForm.tsx)
- Hooks: camelCase with 'use' prefix (useBooking.ts)
- Utils: camelCase (calculatePrice.ts)
- Types: PascalCase (BookingData)
- Constants: UPPER_SNAKE_CASE

### File Organization
- Group by feature, not file type
- Colocate related files
- Max 300 lines per file
- Extract reusable logic to hooks/utils

---

## Testing Strategy

```bash
# Unit tests
npm run test:unit

# Integration tests
npm run test:integration

# E2E tests
npm run test:e2e

# All tests
npm run test

# Coverage
npm run test:coverage
```

### Key Test Scenarios

1. **AI Pricing Engine**
   - Correct quote generation from pricing matrix
   - Fallback pricing when OpenAI fails
   - Edge cases (luxury vehicles, urgent service)

2. **Booking Flow**
   - Complete booking end-to-end
   - Form validation
   - Context persistence

3. **Calendar Integration**
   - Availability fetching
   - Event creation
   - Double-booking prevention

4. **SMS Notifications**
   - Customer confirmation
   - Admin notification
   - Delivery tracking

---

## Deployment

### Vercel Deployment

```bash
# Deploy to production
vercel --prod

# Preview deployment
vercel
```

### Environment Setup
1. Configure environment variables in Vercel dashboard
2. Set up domain (custom or vercel.app)
3. Configure Supabase connection
4. Test OpenAI integration
5. Verify Google Calendar OAuth
6. Test Twilio SMS delivery

---

## API Rate Limits & Costs

### OpenAI
- **Model:** GPT-4 Turbo
- **Cost:** ~$0.01 per pricing quote
- **Rate Limit:** 10,000 requests/min
- **Mitigation:** Cache common quotes, fallback pricing

### Google Calendar
- **Quota:** 1M requests/day (free)
- **Cost:** Free for this use case
- **Mitigation:** Cache availability, batch requests

### Twilio
- **Cost:** $0.0079 per SMS (US)
- **Estimate:** ~$0.02 per booking (2 SMS)
- **Mitigation:** Batch notifications, email fallback

### Supabase
- **Free Tier:** 500MB database, 2GB bandwidth
- **Estimate:** Well within limits for 100s of bookings/month
- **Scaling:** $25/month for Pro if needed

---

## AI Pricing Matrix Management

### Updating Pricing

David can update `/config/pricing-matrix.md` directly:

1. Edit markdown file with new prices
2. Commit to repository (or use admin interface)
3. OpenAI automatically uses new pricing on next quote
4. No code changes required

### Admin Interface (Future)

- Edit pricing matrix through admin dashboard
- Version control for pricing changes
- A/B testing different pricing strategies
- Analytics on quote acceptance rates

---

## Key Features Summary

✅ **AI-Powered Pricing** - OpenAI generates quotes from markdown pricing matrix
✅ **Real-Time Calendar** - Google Calendar integration for availability
✅ **SMS Notifications** - Twilio for customer and admin alerts
✅ **Context 7 MCP** - Persistent booking state management
✅ **Mobile-First** - Responsive design, PWA-ready
✅ **Type-Safe** - Full TypeScript with Zod validation
✅ **Accessible** - WCAG 2.1 AA compliant (Shadcn components)
✅ **Scalable** - Ready for multi-location franchise model

---

## Support & Documentation

- **PRD:** `/docs/PRD.md`
- **Pricing Matrix:** `/config/pricing-matrix.md`
- **API Docs:** `/docs/API.md` (to be created)
- **GitHub Issues:** Track bugs and features
- **OpenAI Docs:** https://platform.openai.com/docs
- **Supabase Docs:** https://supabase.com/docs
- **Next.js Docs:** https://nextjs.org/docs

---

## Next Steps

1. ✅ Initialize project structure
2. ✅ Create PRD and CLAUDE.md
3. ⏳ Set up Next.js with TypeScript
4. ⏳ Configure Tailwind CSS and Shadcn/ui
5. ⏳ Create pricing matrix MD file
6. ⏳ Implement OpenAI pricing integration
7. ⏳ Set up Supabase database
8. ⏳ Build customer booking flow
9. ⏳ Implement Google Calendar integration
10. ⏳ Add Twilio SMS notifications
11. ⏳ Build admin dashboard
12. ⏳ Deploy to Vercel

---

**Remember:** The AI pricing engine is the core differentiator. Focus on making it accurate, fast, and reliable with good fallback strategies.
