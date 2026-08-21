# 🏛️ Architecture & System Design Documentation

This document outlines the complete architectural design, technology stack, directory structure, data flows, state management, security considerations, and deployment model for **Tausif Ansari's Portfolio**.

---

## 1. 🚀 Tech Stack Overview

| Layer | Technology | Version | Purpose |
| :--- | :--- | :--- | :--- |
| **Framework** | Next.js (App Router) | `^16.2.3` / `16.3+` | Server Components, Turbopack, Node.js Serverless API Routes |
| **Runtime** | React / React DOM | `^19.2.5` | Component rendering, hooks, transitions |
| **Package Manager** | `pnpm` | `11.x+` | Fast, deterministic, disk-efficient dependency management |
| **Styling** | Tailwind CSS / CSS | `^4.2.2` | Modern design tokens, glassmorphism, responsive utilities |
| **Animations** | Framer Motion | `^12.38.0` | Scroll triggers, spring physics, 3D card tilts, transitions |
| **Analytics / Cache** | Upstash Redis (REST) | `@upstash/redis ^1.37.0` | Atomic visitor tracking, unique session counting |
| **Notifications** | Sonner | `^2.0.7` | High-performance toast notifications |
| **Mailing** | Nodemailer | `^9.0.5` | Secure SMTP contact form email dispatcher |
| **Typing & Linting** | TypeScript & ESLint | `^6.0.2` / `^9.39.0` | Static type safety and strict code quality enforcement |

---

## 2. 📂 Modular Directory Architecture

```text
Portfolio/
├── docs/                       # Project architecture, Redis guide, QA test cases, deployment
├── public/                     # Static media and vector icons
│   ├── assets/                 # Project preview graphics (SVG/WebP)
│   └── icons/                  # Tech stack vector emblems
└── src/
    ├── app/                    # Next.js App Router root
    │   ├── api/                # Serverless API routes
    │   │   ├── contact/        # SMTP mail dispatch route
    │   │   └── views/          # Upstash Redis view counter routes
    │   │       ├── increment/  # Atomic visitor increment endpoint
    │   │       └── route.ts    # Current view count query endpoint
    │   ├── layout.tsx          # Root HTML layout, SEO metadata, JSON-LD
    │   ├── page.tsx            # Main single-page portfolio view
    │   ├── icon.svg            # Dynamic SVG favicon
    │   ├── manifest.ts         # PWA Web App Manifest
    │   ├── robots.ts           # Search crawler directives
    │   ├── sitemap.ts          # XML Sitemap generator
    │   ├── opengraph-image.tsx # Dynamic OpenGraph social card generator
    │   └── twitter-image.tsx   # Dynamic Twitter card generator
    ├── components/             # React UI components
    │   ├── providers/          # Global UI context & toast providers
    │   ├── ui/                 # Atomic UI components (Button, GlassCard, etc.)
    │   ├── About.tsx           # Bio, metrics, quick facts
    │   ├── Contact.tsx         # Interactive contact form & direct reach
    │   ├── Experience.tsx      # Vertical career & education timeline
    │   ├── FAQ.tsx             # Interactive accordion FAQ section
    │   ├── Footer.tsx          # Site footer, copyright & social links
    │   ├── Hero.tsx            # Dynamic 3D card, live IST clock, visitor badge
    │   ├── Navbar.tsx          # Sticky glass navbar with active section observer
    │   ├── Projects.tsx        # Filterable project gallery with live previews
    │   ├── ResumeModal.tsx     # In-app interactive Google Drive PDF resume viewer
    │   └── Skills.tsx          # Categorized technical skill matrix with animated gauges
    ├── lib/                    # Shared utilities, data models & server helpers
    │   ├── server/             # Server-only utilities (Upstash Redis client)
    │   │   └── redis.ts        # Redis client, health checks, atomic increments
    │   ├── animations.ts       # Shared Framer Motion animation variants
    │   ├── api.ts              # Client-side API fetch client & fallbacks
    │   ├── config.ts           # Environment variable cleaners & sanitizers
    │   ├── data.ts             # Centralized portfolio data (Projects, Skills, Bio)
    │   ├── site.ts             # Site metadata, canonical URL generator
    │   └── utils.ts            # Utility functions (cn / clsx)
    ├── styles/
    │   └── globals.css         # Tailwind CSS v4 design tokens, fonts, custom animations
    └── types/
        └── index.ts            # TypeScript interfaces & data contracts
```

---

## 3. 🔄 Data Flow & Interaction Architecture

### 3.1 Visitor Counter Flow (Upstash Redis)

```mermaid
sequenceDiagram
    autonumber
    actor User as Client Browser
    participant Hero as Hero Component
    participant API as /api/views/increment
    participant Redis as Upstash Redis (Cloud)
    participant Fallback as In-Memory Fallback

    User->>Hero: Loads Portfolio Page
    Hero->>API: POST /api/views/increment (Visitor fingerprint hash)
    alt Upstash Redis is Configured & Reachable
        API->>Redis: SADD portfolio:visited_ips {hash} (TTL: 24h)
        alt New Visit
            API->>Redis: INCR portfolio:views
            Redis-->>API: Returns Updated View Count
        else Returning Visit
            API->>Redis: GET portfolio:views
            Redis-->>API: Returns Existing View Count
        end
        API-->>Hero: { success: true, views: N, source: "upstash" }
    else Redis Offline or Unconfigured
        API->>Fallback: Increment local in-memory counter
        Fallback-->>API: Returns local view count
        API-->>Hero: { success: true, views: N, source: "fallback" }
    end
    Hero->>Hero: Animate Counter (0 -> N with Spring Easing)
```

### 3.2 Contact Form Email Dispatch Flow (Nodemailer)

```mermaid
sequenceDiagram
    autonumber
    actor User as Client Browser
    participant Form as Contact Component
    participant API as /api/contact
    participant SMTP as Google SMTP (smtp.gmail.com:587)
    participant Inbox as Recipient Inbox

    User->>Form: Fills Name, Email & Message -> Clicks Send
    Form->>Form: Client validation & sanitization
    Form->>API: POST /api/contact { name, email, message }
    API->>API: Validate fields & sanitize HTML inputs
    alt SMTP credentials valid
        API->>SMTP: transporter.sendMail(...)
        SMTP->>Inbox: Delivers HTML styled email
        SMTP-->>API: Delivery confirmation
        API-->>Form: { success: true, message: "Sent" }
        Form->>User: Display Sonner Success Toast
    else SMTP Error / Misconfiguration
        API-->>Form: { success: false, error: "Reason" }
        Form->>User: Display Sonner Error Toast & inline message
    end
```

---

## 4. 🛡️ Security & Performance Architecture

### Security Hardening
- **HTML Sanitization**: All contact form inputs are HTML-escaped on the server before being inserted into email templates to prevent HTML/script injection.
- **Server Isolation**: Redis tokens and SMTP credentials are only ever loaded in Server Components or API routes (`nodejs` runtime) and never exposed to the client bundle.
- **Environment Sanitization**: Public and private environment variables are trimmed of spurious quotes and whitespace via `cleanPublicValue` and `cleanEnvValue`.

### Performance Optimizations
- **Next.js Turbopack**: Fast sub-millisecond hot module replacement during development.
- **Dynamic Image Optimization**: Vector assets (SVG) loaded with unoptimized tags for zero rasterization artifacts, while raster images utilize Next.js `next/image` with WebP compression.
- **Dynamic Imports**: Modals (`ResumeModal`) and cursor animations (`CustomCursor`) are dynamically loaded on demand with `ssr: false` to minimize initial bundle size.
- **Scroll Throttling**: Scroll event listeners use passive event listeners to maintain 60 FPS scrolling.

---

## 5. 🌐 SEO & Social Metadata

- **Structured Data (JSON-LD)**: Standard `Person`, `WebSite`, and `FAQPage` schemas injected in `src/app/page.tsx`.
- **Dynamic OpenGraph & Twitter Cards**: Dynamic SVG/PNG cards generated server-side via `src/app/opengraph-image.tsx` and `src/app/twitter-image.tsx`.
- **Dynamic Sitemap & Robots**: Automated XML sitemap generated via `src/app/sitemap.ts` and crawler directives via `src/app/robots.ts`.
