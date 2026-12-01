# Skillora — India-First EdTech Marketplace & Learning Platform

> **Bespoke EdTech Flagship & Learning Infrastructure**  
> Built for practical career advancement and 360° personal readiness (Tech, AI, UI/UX, Startups, Personal Finance, Indian Taxes, and Workplace Etiquette).

---

## 🌟 Key Product Pillars

1. **Two-Sided Marketplace & Skillora Originals**:
   - **Skillora Originals**: Platform-owned, meticulously commissioned flagship courses featuring verified outcome credentials, downloadable real-world templates, and warm amber gold badges (`#F59E0B`).
   - **Creator Marketplace**: Empowering independent Indian educators with transparent, industry-leading creator economics: **97% creator revenue share on self-promoted sales / coupons** vs **37% on organic marketplace sales**.
   - **Curated Learning Pathways**: Structured multi-course career tracks (e.g. *Full-Stack AI Product Engineer in India*, *First-Job & Independent Living: 360° Readiness*, *FinTech & Modern Wealth Mastery*) with genuine bundle price anchoring (save up to 35%).

2. **India-First Pricing Architecture (`₹`)**:
   - **Free (₹0)**: Introductory high-trust hooks (e.g. *First-Job Workplace Etiquette & Salary Counter-Offers*).
   - **Short Focused Courses (₹199–₹499)**: High-intent adulting skills (e.g. *Personal Finance, Indian Tax Basics & ITR-1 Filing*, *Independent Living & Rental Lease Protection*).
   - **Comprehensive Skill Courses (₹599–₹1,499)**: Production job-ready mastery (e.g. *Next.js 15 & AI Engineering*, *Figma Design Systems*, *SQL E-Commerce Analytics*).
   - **Advanced Project Courses (₹1,499–₹3,999)**: Capstone builds (e.g. *React 19 Micro-Frontends*, *Financial Modeling & Startup Valuation*).
   - **Multi-Course Bundles (₹999–₹2,999)**: Discounted pathway certifications.

3. **Anti-AI-Slop Visual Design & 3D Aesthetics**:
   - **Color System**: Custom rich purple theme (`#7C3AED` / `#8B5CF6`) paired with deep obsidian dark mode (`#09090B`).
   - **Strict Zero-Glassmorphism Rule**: Solid, cleanly elevated cards (`#121216`) with subtle `1px solid rgba(255, 255, 255, 0.08)` borders.
   - **Interactive 3D Hero Scene**: Three.js mouse-reactive **Skillora Knowledge Prism & Orbiting Skill Nodes** rendered directly in the hero header.
   - **3D Perspective Tilt**: Micro-interactive `transform-style: preserve-3d` spring hover physics on all course cards and pathways.
   - **Typography**: Geometric display font (`Plus Jakarta Sans`) paired with `Inter` UI text and `JetBrains Mono` for currency (`₹`), lesson durations, and metrics.

4. **Zero Dead Ends Rule**:
   - Every single button, filter, tab, video seekbar, quiz question, promo code, checkout simulation, certificate generator, and refund request is 100% interactive and functional.

---

## 🛠 Tech Stack & Architecture

- **Frontend**:
  - React 18, TypeScript, Vite
  - Tailwind CSS (Obsidian Dark Theme + Light Mode toggle)
  - Three.js (Interactive 3D Knowledge Prism Canvas)
  - Framer Motion (Spring-based drawers, tabs, and modals)
  - Lucide Icons
- **Backend & Database**:
  - Node.js & Express
  - Persistent JSON Storage (`server/data/store.json`) with auto-seeding on boot
  - JWT Authentication stored in HTTP-only, secure cookies
  - `bcryptjs` password hashing (12 salt rounds)
  - `helmet` (configured for cross-origin streaming media and Unsplash assets)
  - `cors` with credential support
  - `express-rate-limit` on API and AI endpoints
- **AI Agent Integration**:
  - Secure backend proxy routes (`/api/ai/chat` & `/api/ai/course-outline`)
  - Google Gemini API integration with an intelligent contextual pedagogical fallback engine that guarantees zero crashes even without an API key.

---

## 🚀 Quickstart Guide

### 1. Install Dependencies
```bash
# Install root, server, and client packages
npm run install:all
```

### 2. Start Backend Server
```bash
cd server
npm start
# Runs on http://localhost:5000 with Helmet, Rate Limiting, and SQLite/JSON Store
```

### 3. Start Frontend Client (Development)
```bash
cd client
npm run dev
# Opens Vite dev server on http://localhost:5173 with proxy to :5000
```

### 4. Or Run Full-Stack Unified Production Server
```bash
# Build frontend
npm --prefix client run build

# Start server (serves frontend + API from a single port)
cd server
npm start
# Visit http://localhost:5000 in your browser!
```

---

## 👥 Unified Role Switcher

Test all platform sides seamlessly using the top navbar role switcher:
- **Learner View**: Outcome Finder, Course Catalog, Video Learning Workspace, Quiz Assessments, Downloadable Certificates, and Wishlist.
- **Creator Studio**: 97%/37% transparent revenue split analytics, Course Builder with **Creator AI Co-Pilot (Generate 5-Module Outline with Gemini)**, and Catalog status.
- **Admin Moderation**: Course Approval/Rejection workflow, Full Platform Financial & Payout Ledger, and 30-Day Refund review queue.
