# OmniMarket (Scholar's Arsenal) - Comprehensive Project Analysis & Thesis Primer

## 1. Executive Summary
**OmniMarket** (also referred to as Scholar's Arsenal) is a full-stack, serverless e-commerce web application designed as a premium marketplace catering to students, professionals, and design enthusiasts. It sells globally award-winning stationery, electronics, and lifestyle gear. The platform distinguishes itself through a high-end, immersive, brutalist-inspired UI/UX, incorporating complex 3D CSS animations, page transitions, and interactive micro-animations native to modern web design trends ("Liquid Glass", Neo-Brutalism).

From a functional standpoint, the platform operates as a modern drop-shipping storefront featuring:
- Seamless passwordless authentication (Magic Links).
- A robust Student Verification system where users can upload student IDs to unlock permanent specialized pricing tiers.
- A built-in gamified Referral System.
- Secure, integrated payment processing and automated email confirmations upon checkout.

## 2. System Architecture & Tech Stack

### Frontend Architecture
* **Core Framework:** React 19 + Vite.
* **Routing:** `react-router-dom` with Framer Motion `AnimatePresence` to enable fluid, app-like page transitions.
* **State Management:** `zustand` is used extensively for global state handling (`useAuth` for user sessions, `useCart` for shopping basket state, `useFavorites` for wishlist functionalities).
* **Data Fetching:** `@tanstack/react-query` to handle caching, background fetching, and optimizing reads for product catalog data.
* **Styling Engine:** Tailwind CSS combined with custom CSS (`index.css`/`App.css`) and PostCSS. 
* **Animation & 3D Layer:** `framer-motion` for complex scroll-linked animations and page transitions. CSS 3D Transforms (`HeroWithPenShowcase.jsx`) are used to create cinematic scrolling effects (e.g., rotating 3D cubes of product categories). `react-parallax-tilt` is used for dynamic 3D card tilt effects on product detail pages.

### Backend & Serverless Architecture
* **Database & Auth:** Supabase (PostgreSQL). Handles user data, Magic Link authentication, role-based access logic (via Admin accounts), and blob storage for uploaded student IDs.
* **Serverless Functions:** Vercel Serverless Functions (`/api/checkout.js`, `/api/webhook.js`) running Node.js environments to act as secure middle layers for third-party integrations (Stripe, Resend).
* **Hosting:** Vercel (configured via `vercel.json` to handle React router rewrites and cache headers).

## 3. Database Schema (PostgreSQL via Supabase)
The system relies on a relational schema integrated directly with Supabase's Auth ecosystem:

* **`users` Table:**
  * Linked 1:1 with Supabase `auth.users`.
  * Fields tracking `is_student_verified` (boolean), `student_id_url` (reference to Supabase Storage bucket), `discount_percent`, `referral_code`, and `credits_usd`.
* **`products` Table:**
  * Contains inventory details natively (though currently partially mocked via a frontend data file for speed). Includes `price_usd`, `student_price_usd`, JSONB arrays for `awards`, stock status, and category descriptors.
* **`orders` Table:**
  * Tracks historical purchases referencing `user_id`, mapping `stripe_session_id`, storing purchased `items` as JSONB, total cost, and fulfillment `status`.

## 4. Core Features & Technical Implementations

### A. E-Commerce Engine
The catalog highlights varying pricing models (MSRP vs. Student Price). The user utilizes the `useCart` Zustand store to compile their "Arsenal." The `CheckoutModal` calculates totals dynamically and initiates a POST request to `/api/checkout`, mapping frontend cart data to a secure Stripe Checkout Session.

### B. User Authentication & Authorization
The platform uses Supabase **Magic Links** (OTP via Email). Inside `AuthModal.jsx`, standard password workflows are bypassed in favor of secure, frictionless email-based entry. Users' sessions are synced globally via the `useAuth` hook.

### C. Student Verification & Admin Panel
A specialized workflow where:
1. A user uploads a photo of their university ID to a Supabase bucket (`student_ids`).
2. Their account status flips to pending.
3. An administrator (hardcoded mapped emails like `admin@scholarsarsenal.com`) accesses `AdminPanel.jsx`, which pulls all users where `student_id_url` is not null and `is_student_verified` is false.
4. The admin visualizes the uploaded ID.
5. Upon approval, a Postgres update grants the user `is_student_verified = true` and updates their `discount_percent = 10`.

### D. Referral gamification
`ReferralDashboard.jsx` calculates an invite loop. If a user refers 3 classmates, the frontend visually tracks progress, incentivizing users to share their unique referral link suffix (e.g., `/?ref=CODE`).

### E. Advanced UX/UI Mechanics
* **Custom Magnetic Cursor:** A custom cursor (`CustomCursor.jsx`) overrides the default mouse pointer, providing interactive visual feedback based on the elements being hovered over.
* **Pre-loader:** A cinematic loading screen (`Preloader.jsx`) runs while assets and fonts initialize.
* **Scroll-Linked Animations:** The Hero section transforms vertical scroll progress into X/Y axis rotations of a 3D categorical cube using Framer Motion's `useScroll` and `useTransform` hooks.
* **Mix-Blend Filtering:** High usage of `mix-blend-screen`, `grayscale`, and CSS hue-rotation allows scraped product images with white backgrounds to blend perfectly onto dark, brutalist backgrounds without requiring PNG alpha-channel deep-etching.

## 5. Third-Party Integrations
* **Stripe (Payments):** Handles PCI-compliant financial offloading. The backend dynamically creates line items in `api/checkout.js`.
* **Stripe Webhooks:** `api/webhook.js` acts as an asynchronous ear. When Stripe successfully debits a card (`checkout.session.completed`), the endpoint intercepts the payload, verifies the Stripe cryptographic signature (`stripe-signature` header), and triggers fulfillment logic.
* **Resend (Transactional Emails):** Once the Stripe webhook fires successfully, the serverless function triggers the Resend API to dispatch a cleanly formatted HTML email receipt to the customer.

## 6. Potential Thesis Topics & Research Areas
If utilizing this project as the basis for a computer science or HCI (Human-Computer Interaction) thesis, several angles can be explored:
1. **Impact of Gamification and Identity Verification on E-Commerce Conversion Rates:** Analyzing how the "Student ID upload" barrier acts as an exclusivity mechanic rather than a hurdle, increasing perceived value.
2. **Serverless Architectures for Low-Latency E-Commerce Webhooks:** Exploring the reliability and speed of Vercel Serverless Functions paired with Stripe Webhooks vs. traditional persistent servers.
3. **Advanced CSS and Framer Motion in Modern Web Apps:** A study on how dropping framerates and heavy DOM manipulations via scroll-linked 3D animations impact Core Web Vitals (LCP, CLS, INP) compared to static sites.
4. **Frictionless Auth Models:** Analyzing the drop-off rates and security implications of OTP Magic Links vs. traditional Password + MFA strategies in retail platforms.
