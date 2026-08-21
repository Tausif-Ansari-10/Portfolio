# 📚 Portfolio Documentation Hub

Welcome to the comprehensive technical documentation for **Tausif Ansari's Portfolio**. This repository is built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Upstash Redis**.

---

## 📑 Documentation Index

Explore the detailed documentation guides below:

| Document | Description |
| :--- | :--- |
| **[🏛️ Architecture & System Design](./ARCHITECTURE.md)** | Deep dive into system architecture, App Router topology, component hierarchy, Redis data flows, API specifications, and security model. |
| **[⚡ Upstash Redis Guide](./UPSTASH_REDIS_GUIDE.md)** | Step-by-step setup for Upstash Redis, keyspace schema, atomic counter operations, rate limiting, and resilient local fallback mode. |
| **[🧪 Test Cases & QA Matrix](./TEST_CASES.md)** | Complete verification matrix covering unit, integration, responsive viewport, accessibility, and SEO validation test suites. |
| **[🚀 Deployment & Production Guide](./DEPLOYMENT.md)** | Deployment workflow for Vercel, production environment variable configuration, build verification, and performance audits. |

---

## 🗺️ High-Level Directory Overview

```text
Portfolio/
├── docs/                       # Comprehensive documentation suite
│   ├── README.md               # Documentation hub (This file)
│   ├── ARCHITECTURE.md         # Architecture & system design
│   ├── DEPLOYMENT.md           # Vercel deployment & production guide
│   ├── TEST_CASES.md           # QA test suites & verification matrix
│   └── UPSTASH_REDIS_GUIDE.md  # Upstash Redis setup & diagnostics
├── public/                     # Static media, SVG icons, and preview assets
│   ├── assets/                 # Project preview graphics
│   └── icons/                  # Tech stack vector emblems
├── src/
│   ├── app/                    # Next.js App Router (pages, layouts, metadata, API routes)
│   │   ├── api/                # Serverless API routes (contact, views)
│   │   ├── layout.tsx          # Root HTML layout, SEO metadata, JSON-LD schemas
│   │   ├── page.tsx            # Single-page portfolio application
│   │   ├── icon.svg            # Dynamic SVG favicon
│   │   ├── manifest.ts         # PWA Web App Manifest
│   │   ├── robots.ts           # Search crawler directives
│   │   ├── sitemap.ts          # Dynamic XML Sitemap generator
│   │   ├── opengraph-image.tsx # Dynamic OpenGraph social card generator
│   │   └── twitter-image.tsx   # Dynamic Twitter card generator
│   ├── components/             # React UI components
│   │   ├── providers/          # Context providers & global UI wrappers
│   │   ├── ui/                 # Reusable atomic UI components (Button, GlassCard, etc.)
│   │   ├── Hero.tsx            # 3D interactive hero with live counters & typewriter
│   │   ├── About.tsx           # Bio, key metrics, and profile details
│   │   ├── Projects.tsx        # Featured projects showcase with category filters
│   │   ├── Skills.tsx          # Interactive technical skills matrix & progress bars
│   │   ├── Experience.tsx      # Interactive career timeline & education history
│   │   ├── FAQ.tsx             # Interactive accordion FAQ section
│   │   ├── Contact.tsx         # Contact form with Nodemailer & copy utilities
│   │   ├── Navbar.tsx          # Responsive navigation bar with scroll detection
│   │   ├── Footer.tsx          # Site footer & social connections
│   │   └── ResumeModal.tsx     # In-app interactive resume viewer
│   ├── lib/                    # Configuration, data models, and server utilities
│   │   ├── server/             # Server-only utilities (Upstash Redis client)
│   │   ├── animations.ts       # Framer Motion animation presets
│   │   ├── api.ts              # Client-side API fetch wrappers
│   │   ├── config.ts           # Environment variable sanitizers
│   │   ├── data.ts             # Static content & portfolio data source
│   │   ├── site.ts             # Site metadata & canonical URL utilities
│   │   └── utils.ts            # ClassName merging helpers (clsx)
│   ├── styles/                 # Global styles & Tailwind CSS v4 design tokens
│   └── types/                  # TypeScript interface definitions
├── .env.example                # Environment variables template
├── eslint.config.mjs           # Flat ESLint configuration
├── next.config.ts              # Next.js compiler & security configurations
├── package.json                # Dependencies and pnpm scripts
├── pnpm-lock.yaml              # Deterministic dependency lockfile
└── tsconfig.json               # TypeScript compiler configuration
```

---

## ⚡ Quick Links

- [Root README](../README.md) — Main repository overview and quick start guide.
- [Live Portfolio](https://portfolio-tausif.vercel.app) — Production deployment.
- [GitHub Repository](https://github.com/Tausif-Ansari-10/Portfolio) — Source code repository.
