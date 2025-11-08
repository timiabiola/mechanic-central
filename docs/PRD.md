# Product Requirements Document (PRD)
## Mobile Mechanic Service Booking App

**Version:** 1.0
**Date:** November 7, 2025
**Project Owner:** Timi Abiola, Enlightened Informatics Inc.
**Client:** David - Mobile Mechanic Services (DFW Area, Texas)

---

## 1. Executive Summary

### Problem Statement
David's mobile mechanic business currently relies heavily on phone calls for booking, which creates operational inefficiency. Approximately 60% of calls are customers asking for pricing on standard services, which takes time away from actual work. Current booking systems tested (complex multi-step forms, AI phone systems) have failed due to over-complexity or inability to handle the unique pricing variables in mobile mechanic work.

### Solution
A streamlined mobile-first app that allows customers to:
1. Select their vehicle specifications
2. Choose from a menu of available services
3. Receive instant AI-powered pricing estimates (via OpenAI integration with pricing matrix)
4. Book appointments directly based on real-time Google Calendar availability
5. Reduce inbound "pricing" calls by 50-60%

### Success Metrics
- **Primary:** 50%+ reduction in pricing-related phone calls
- **Secondary:** 30%+ increase in qualified bookings
- **Tertiary:** Average booking time under 3 minutes per customer
- **Operational:** Zero double-bookings through calendar integration

---

## 2. Product Overview

### Core Value Proposition
"Book your mobile mechanic in under 3 minutes - see AI-powered pricing, pick your time, get it done."

### Target Users
- **Primary:** Vehicle owners in DFW area needing mobile mechanic services
- **Secondary:** David and his mechanics (admin/notification recipients)

### Platform
- **Phase 1:** Progressive Web App (PWA) - works on all devices, installable on phones
- **Phase 2 (Future):** Native iOS and Android apps

---

## 3. Core Features & Requirements

### 3.1 AI-Powered Pricing Engine (NEW)

**User Story:** As a customer, I need accurate pricing based on my specific vehicle and service needs without calling.

**Requirements:**
- Pricing matrix stored in markdown file (easy for David to update)
- OpenAI integration to interpret pricing rules and generate quotes
- Natural language processing for complex pricing scenarios
- Real-time quote generation (< 2 seconds)
- Explanation of pricing breakdown
- Fallback to base pricing if AI fails

**Pricing Matrix Structure (Markdown):**
```markdown
# Pricing Matrix - David's Mobile Mechanic

## Base Services

### Oil Change
- Standard vehicles (4-cylinder): $45-65
- V6 engines: $55-75
- V8 engines: $65-85
- Luxury brands (BMW, Mercedes, Audi): Add $20
- Synthetic oil: Add $15-25
- Diesel: Add $30

### Brake Pad Replacement
- Front pads only (standard): $120-180
- Rear pads only (standard): $100-150
- All four pads (standard): $200-300
- Luxury vehicles: Add $50-100
- Performance vehicles: Add $75-150
- Trucks/SUVs: Add $30-50

### Timing Belt Replacement
- 4-cylinder: $400-600
- V6: $500-750
- V8: $700-1000
- Luxury brands: Add $200-300
- Includes water pump replacement

## Vehicle Type Modifiers

### Luxury Brands
- BMW, Mercedes, Audi, Lexus, Infiniti, Cadillac
- Base modifier: +$20-50 depending on service
- Specialty tools required: Additional $30

### Performance Vehicles
- Sports cars, modified vehicles, high-performance
- Base modifier: +$50-100
- Additional inspection time included

### Trucks/SUVs
- F-150, Silverado, Tahoe, Suburban, etc.
- Base modifier: +$25-50
- Larger fluid capacity, more labor

## Service Area
- Dallas County: $0 travel fee
- Tarrant County: $0 travel fee
- Collin County: $15 travel fee
- Denton County: $20 travel fee
- Outside core DFW: $30-50 travel fee

## Urgent Service
- Same-day/emergency: Add $50-75
- After hours (6pm-8am): Add $75-100
- Weekends: Add $25

## Diagnostic Services
- Basic diagnostic: $75
- Complex electrical diagnostic: $100-150
- Engine diagnostic: $85-125
- Free if repair performed same visit
