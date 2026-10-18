# 🎙️ DevDoes AI Calling CRM — Landing & Enquiry Website

A modern, high-conversion SaaS marketing website for **DevDoes AI Calling CRM**, an AI-powered lead follow-up platform that automates customer communication through AI voice calls, WhatsApp messages, and intelligent appointment scheduling.

---

## 🌟 Key Highlights & Philosophy

- **Dark, Premium AI-Tech Theme**: Deep black (`#07090e`), charcoal cards (`#0c101d`), soft slate typography, and electric blue/indigo accents.
- **Conversion-Optimized Hero**: Bold headline, 3 immediate value propositions, and a high-fidelity interactive CRM dashboard mockup showcasing live call telemetry, bilingual Telugu/English conversation snippets, and acoustic waveform animations.
- **Interactive Solution Inspector**: Deep dive into the 6 core capabilities with live metric previews.
- **Visual 4-Step Workflow**: Connected horizontal stepper on desktop, vertical responsive flow on mobile.
- **Operational Dashboard Telemetry Preview**: Realistic sample demonstration with interactive recent call activity table, functional audio recording player with speed controls, and lead distribution analytics.
- **Comprehensive 10-Question FAQ**: Search-enabled accordion answering critical platform questions.
- **Enterprise-Grade Enquiry & Demo Booking Engine**:
  - Full client-side & server-side validation (email, international phone formats, required fields).
  - Anti-spam honeypot protection (`_hp_company`).
  - IP-based rate limiting / flood prevention.
  - Generates verifiable reference tracking IDs (`DEMO-XXXXXXXX-XXXX`).
  - **Zero false positives**: Never displays a fake success banner if data write fails.
  - Automatic fallback between Firebase Firestore and persistent local JSON store (`server/data/enquiries.json`).
  - **Integrated Business Team Triage Portal**: Press `Ctrl + Shift + E` or click the footer link to review, filter, update triage statuses, or export all submissions to CSV.

---

## 🏛️ Website Architecture (All 12 Sections)

| Section | Title / Component | Purpose |
|---|---|---|
| **1. Navbar** | Sticky Navigation Bar | Brand wordmark, smooth scrolling navigation links, mobile drawer menu, and primary "Book a Free Demo" CTA. |
| **2. Hero** | Never Miss a Lead. Let AI Handle the Follow-Up. | Value proposition, CTA buttons, 3 core benefit badges, and interactive CRM calling telemetry window. |
| **3. The Problem** | Every Missed Follow-Up Is a Missed Opportunity | 5 clean cards highlighting unanswered leads, slow response times, manual dialing fatigue, missed appointments, and visibility blind spots. |
| **4. The Solution** | Meet Your AI-Powered Calling Assistant | 6 core capabilities with an interactive capability inspector showing verification metrics and technical specifications. |
| **5. How It Works** | 4-Step Lead Lifecycle | Visual workflow from lead capture to automatic calling, scheduling, and dashboard tracking. |
| **6. Features** | Core Architecture | 6 feature cards: AI Voice Calling, WhatsApp Follow-Ups, Appointment Scheduling, Call History, Lead Reports, and Multi-Client Management. |
| **7. Dashboard Preview** | Everything You Need to Track Your Leads | Product UI preview with metrics, filterable calls table, interactive audio waveform player with transcripts, and status distribution bars. |
| **8. Industries** | Built for Businesses That Depend on Follow-Ups | Healthcare/Clinics, Real Estate, Education, Sales Teams, Service Businesses, and other lead-driven funnels (with non-restriction disclaimer). |
| **9. Benefits** | Spend Less Time Chasing Leads | Grounded operational metrics: faster response, reduced manual work, synchronized calendar booking, and 100% conversation transparency. |
| **10. FAQs** | Frequently Asked Questions | 10 PRD-defined questions with instant keyword search and accessible expand/collapse accordions. |
| **11. Demo Form** | See How AI Calling Can Work for Your Business | High-conversion enquiry form with full field validation, multi-select services, contact preferences, honeypot protection, and real database write. |
| **12. Footer** | Branding, Legal & Team Links | Company summary, quick links, Privacy Policy and Terms of Service modals, and discreet team submissions portal link. |

---

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Vite 8, Tailwind CSS v4, Lucide React Icons
- **Backend API**: Node.js, Express, tsx, CORS, dotenv
- **Database / Storage**:
  - Primary Local Store: Atomic persistent JSON store in `server/data/enquiries.json` (zero config needed, guaranteed durability)
  - Cloud Database: Built-in Firebase Firestore support (`devdoes_landing_enquiries` collection) via environment variables

---

## 🚀 Quickstart Guide

### 1. Prerequisites
- Node.js 18+ (tested on v24)
- npm 10+

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration
Copy the template configuration:
```bash
cp .env.example .env
```

Default settings in `.env`:
```env
PORT=3001
ADMIN_SECRET_KEY=devdoes-demo-admin-2026
```

#### Optional Firebase Firestore Configuration:
If you wish to sync submissions to your Firebase project, provide your Firebase credentials in `.env`:
```env
FIREBASE_API_KEY=AIzaSy...
FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_STORAGE_BUCKET=your-project.appspot.com
FIREBASE_MESSAGING_SENDER_ID=1234567890
FIREBASE_APP_ID=1:1234567890:web:abcdef
```
*Note: If Firebase credentials are not provided, the server automatically persists all enquiries to `server/data/enquiries.json` without any data loss.*

### 4. Run Locally (Full-Stack)
Start both the Express API server and the Vite development server concurrently:
```bash
npm run dev
```
- **Landing Website**: [http://localhost:3000](http://localhost:3000)
- **Backend API Server**: [http://localhost:3001](http://localhost:3001)
- **API Health Check**: `http://localhost:3001/api/health`

### 5. Production Build
```bash
npm run build
```
Builds the static assets into `dist/` ready for deployment on Vercel, Netlify, Cloudflare Pages, or AWS S3.

---

## 📡 Backend API Reference

### `POST /api/enquiries`
Submits a demo request.
- **Request Body**:
  ```json
  {
    "fullName": "Rajesh Kumar",
    "businessName": "Apex Living",
    "workEmail": "rajesh@apexliving.in",
    "mobileNumber": "+91 98450 12345",
    "industry": "Real Estate Agencies",
    "websiteUrl": "https://apexliving.in",
    "monthlyLeadVolume": "500 – 2,000 leads / month",
    "interestedServices": ["AI Voice Calling", "WhatsApp Automation"],
    "additionalRequirements": "Looking to automate first-touch site-visit bookings.",
    "preferredContact": "WhatsApp",
    "consent": true
  }
  ```
- **Response (201 Created)**:
  ```json
  {
    "success": true,
    "enquiryId": "DEMO-MVE0QTB1-1CR9",
    "storageEngine": "local_file",
    "message": "Thank you! Your demo request has been securely recorded."
  }
  ```

### `GET /api/enquiries`
DevDoes Team submissions review endpoint.
- **Header**: `X-Admin-Key: devdoes-demo-admin-2026` or Query: `?key=devdoes-demo-admin-2026`
- Returns count and full submissions array.

### `PATCH /api/enquiries/:id/status`
Update lead status (`new` | `contacted` | `demo_scheduled` | `closed`).

### `GET /api/health`
Returns server operational status, total stored enquiries, and Firebase connection status.

---

## 🔒 Security & Spam Prevention

1. **Anti-Spam Honeypot**: Hidden `_hp_company` field catches automated crawlers and drops malicious requests.
2. **Server-Side Validation**: Sanitizes and strictly validates inputs regardless of client manipulation.
3. **Rate Limiting**: Throttles rapid repeat submissions from the same IP address.
4. **Environment Isolation**: API credentials and secrets remain strictly in backend environment variables.

---

## 📝 License
Proprietary & Confidential — Built for DevDoes AI Calling CRM.
