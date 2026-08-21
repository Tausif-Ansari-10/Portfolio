<div align="center">

# 🌌 Tausif Ansari — Full Stack Developer Portfolio

<p align="center">
  A state-of-the-art, high-performance developer portfolio built with <b>Next.js 16 (App Router)</b>, <b>React 19</b>, <b>TypeScript</b>, <b>Tailwind CSS v4</b>, <b>Framer Motion</b>, and <b>Upstash Redis</b>.
</p>

<p align="center">
  <a href="https://portfolio-tausif.vercel.app"><strong>Explore Live Demo »</strong></a>
  ·
  <a href="./docs/README.md"><strong>Documentation Hub »</strong></a>
  ·
  <a href="https://github.com/Tausif-Ansari-10/Portfolio/issues">Report Bug</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js%2016-black?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React%2019-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript%206-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind%20CSS%20v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Framer%20Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/Upstash%20Redis-00E599?style=for-the-badge&logo=redis&logoColor=white" alt="Upstash Redis" />
  <img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" />
  <img src="https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge" alt="License: MIT" />
</p>

---

![Portfolio Preview](./public/assets/portfolio-preview.svg)

</div>

## ✨ Key Features & Architectural Highlights

- 💎 **Ultra-Modern Glassmorphic UI**: Midnight carbon theme (`#050508`), custom neon cyan accents, dynamic mesh gradients, and multi-layered backdrop blur effects.
- 🎯 **Interactive 3D Hero Card**: Mouse-driven 3D parallax tilt with spring physics, aurora lighting effects, one-click code copy, and live IST (Asia/Kolkata) clock.
- ⚡ **Next.js 16 & Turbopack Engine**: Leveraging Next.js App Router, React 19 Server Components, streaming rendering, and dynamic OpenGraph card generation.
- 📊 **Real-Time Atomic Visitor Counter**: Serverless visitor analytics powered by **Upstash Redis REST API** with unique 24-hour fingerprint deduplication and a resilient local in-memory fallback.
- 🎭 **Framer Motion Micro-Interactions**: Scroll-triggered animations, interactive skill gauges, category filter transitions, and dynamic custom cursor.
- ✉️ **Production-Grade Contact Dispatcher**: Secure SMTP email pipeline via **Nodemailer** with server-side HTML sanitization, input validation, and Sonner toast notifications.
- 📄 **Interactive In-App Resume Modal**: Seamless embedded Google Drive PDF viewer with direct one-click download support.
- 🌐 **Lighthouse 95+ SEO & Metadata**: Complete JSON-LD structured schemas (`Person`, `WebSite`, `FAQPage`), dynamic XML sitemaps, robots crawler directives, and dynamic SVG favicon.

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend Framework** | [Next.js 16](https://nextjs.org/) (App Router), [React 19](https://react.dev/) |
| **Languages & Types** | [TypeScript 6](https://www.typescriptlang.org/), [ESLint 9](https://eslint.org/) |
| **Styling & Design Tokens** | [Tailwind CSS v4](https://tailwindcss.com/), Vanilla CSS Variables |
| **Motion & Dynamics** | [Framer Motion 12](https://www.framer.com/motion/), [React Type Animation](https://github.com/maxeth/react-type-animation) |
| **Database & Cache** | [Upstash Redis](https://upstash.com/) (Serverless REST API) |
| **Email & Notifications** | [Nodemailer](https://nodemailer.com/), [Sonner](https://sonner.emilkowal.ski/) |
| **Icons & Media** | [React Icons](https://react-icons.github.io/react-icons/), Custom SVG Vector Assets |
| **Package Manager** | [pnpm](https://pnpm.io/) (11.x+) |
| **Hosting & Edge** | [Vercel](https://vercel.com/) |

---

## 📂 Pristine Project Structure

```text
Portfolio/
├── docs/                       # Comprehensive documentation hub
│   ├── README.md               # Documentation directory index
│   ├── ARCHITECTURE.md         # Architecture, data flows & security design
│   ├── DEPLOYMENT.md           # Vercel deployment & production guide
│   ├── TEST_CASES.md           # QA test suites & verification matrix
│   └── UPSTASH_REDIS_GUIDE.md  # Upstash Redis setup & diagnostic guide
├── public/                     # Static media and vector icons
│   ├── assets/                 # Project preview illustrations
│   └── icons/                  # Tech stack vector emblems
├── src/
│   ├── app/                    # Next.js App Router root
│   │   ├── api/                # Serverless API routes
│   │   │   ├── contact/        # SMTP contact email dispatcher
│   │   │   └── views/          # Upstash Redis visitor count endpoints
│   │   │       ├── increment/  # Atomic unique visitor increment route
│   │   │       └── route.ts    # Visitor count lookup route
│   │   ├── layout.tsx          # Root layout, metadata & JSON-LD schemas
│   │   ├── page.tsx            # Single-page portfolio application
│   │   ├── icon.svg            # Dynamic SVG favicon
│   │   ├── manifest.ts         # PWA Web App Manifest
│   │   ├── robots.ts           # Search crawler directives
│   │   ├── sitemap.ts          # XML Sitemap generator
│   │   ├── opengraph-image.tsx # Dynamic OpenGraph social card
│   │   └── twitter-image.tsx   # Dynamic Twitter card
│   ├── components/             # React UI components
│   │   ├── providers/          # Global UI providers (Sonner, Cursor, etc.)
│   │   ├── ui/                 # Atomic UI components (Button, GlassCard, etc.)
│   │   ├── Hero.tsx            # 3D interactive hero with live counters
│   │   ├── About.tsx           # Bio, stats, and quick facts
│   │   ├── Projects.tsx        # Project gallery with category filters
│   │   ├── Skills.tsx          # Technical skills matrix & progress bars
│   │   ├── Experience.tsx      # Career timeline & education history
│   │   ├── FAQ.tsx             # Interactive accordion FAQ section
│   │   ├── Contact.tsx         # Contact form with copy-to-clipboard
│   │   ├── Navbar.tsx          # Responsive navigation bar
│   │   ├── Footer.tsx          # Site footer & social connections
│   │   └── ResumeModal.tsx     # In-app interactive resume viewer
│   ├── lib/                    # Shared libraries & utilities
│   │   ├── server/             # Server-only utilities (Upstash Redis client)
│   │   │   └── redis.ts        # Redis client, health checks, atomic increments
│   │   ├── animations.ts       # Framer Motion animation presets
│   │   ├── api.ts              # Client API fetch wrappers
│   │   ├── config.ts           # Environment variable sanitizers
│   │   ├── data.ts             # Portfolio data (Projects, Skills, Bio)
│   │   ├── site.ts             # Site metadata & canonical URL utilities
│   │   └── utils.ts            # ClassName merging helpers (clsx)
│   ├── styles/
│   │   └── globals.css         # Global styling & Tailwind v4 design tokens
│   └── types/
│       └── index.ts            # Central TypeScript interface contracts
├── .env.example                # Environment variables template
├── eslint.config.mjs           # Flat ESLint configuration
├── next.config.ts              # Next.js compiler & security configurations
├── package.json                # Project dependencies & scripts
├── pnpm-lock.yaml              # Deterministic pnpm dependency lockfile
└── tsconfig.json               # TypeScript compiler configuration
```

---

## 🚀 Getting Started

### 1. Prerequisites

- **Node.js**: `20.x` or higher
- **pnpm**: `11.x` or higher (or `npm` / `yarn`)

### 2. Installation

Clone the repository and install dependencies with `pnpm`:

```bash
# Clone the repository
git clone https://github.com/Tausif-Ansari-10/Portfolio.git

# Navigate into the project folder
cd Portfolio

# Install dependencies deterministically
pnpm install
```

### 3. Environment Variables Setup

Copy the example environment file and populate your variables:

```bash
cp .env.example .env
```

| Variable | Description | Default / Example |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL of your portfolio | `http://localhost:3000` |
| `NEXT_PUBLIC_GITHUB_LINK` | GitHub profile link | `https://github.com/Tausif-Ansari-10` |
| `NEXT_PUBLIC_LINKEDIN_LINK`| LinkedIn profile link | `https://linkedin.com/in/tausif-ansari-` |
| `NEXT_PUBLIC_RESUME_LINK` | Google Drive link for resume preview | `https://drive.google.com/...` |
| `NEXT_PUBLIC_PROJECT_1_GITHUB`| Project 1 repository link | `https://github.com/...` |
| `NEXT_PUBLIC_PROJECT_2_GITHUB`| Project 2 repository link | `https://github.com/...` |
| `NEXT_PUBLIC_PROJECT_2_LIVE` | Project 2 live deployment link | `https://tausif-ansari.vercel.app` |
| `UPSTASH_REDIS_REST_URL` | Upstash Redis REST endpoint URL | `https://your-db.upstash.io` |
| `UPSTASH_REDIS_REST_TOKEN` | Upstash Redis REST token | `your_token_here` |
| `SMTP_HOST` | SMTP server host | `smtp.gmail.com` |
| `SMTP_PORT` | SMTP server port | `587` |
| `SMTP_USER` | Authenticated email address | `your_email@gmail.com` |
| `SMTP_PASS` | Google App Password | `xxxx xxxx xxxx xxxx` |
| `CONTACT_EMAIL` | Email to receive contact inquiries | `t.ansari85112@gmail.com` |

> [!NOTE]
> If `UPSTASH_REDIS_REST_URL` is omitted, the portfolio gracefully uses an in-memory counter with zero errors.

### 4. Run Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application with Turbopack fast-refresh.

---

## 📜 Available Scripts

| Script | Command | Description |
| :--- | :--- | :--- |
| **`pnpm dev`** | `next dev --turbopack` | Starts the local dev server with Turbopack. |
| **`pnpm build`** | `pnpm run check && next build` | Runs full quality check and compiles production build. |
| **`pnpm start`** | `next start` | Starts the production server locally. |
| **`pnpm lint`** | `eslint .` | Runs ESLint analysis across all files. |
| **`pnpm lint:fix`** | `eslint . --fix` | Automatically fixes auto-fixable lint issues. |
| **`pnpm typecheck`** | `tsc -p tsconfig.check.json --noEmit` | Strict type checking without emitting JS. |
| **`pnpm check`** | `pnpm run lint && pnpm run typecheck` | Comprehensive linting & type verification. |
| **`pnpm deploy:prod`**| `npx vercel --prod` | Deploys directly to Vercel production. |
| **`pnpm release`** | `pnpm run check && npx vercel --prod` | Verifies checks and releases to production. |

---

## 📚 Complete Documentation Suite

For detailed technical guides, see the [`docs/`](./docs) folder:

- **[🏛️ Architecture & System Design](./docs/ARCHITECTURE.md)** — Architectural design, App Router topology, and security model.
- **[⚡ Upstash Redis Guide](./docs/UPSTASH_REDIS_GUIDE.md)** — Setup, keyspace schema, and counter diagnostics.
- **[🧪 QA Test Cases & Matrix](./docs/TEST_CASES.md)** — QA test suites, responsive viewport matrix, and test plans.
- **[🚀 Deployment & Production Guide](./docs/DEPLOYMENT.md)** — Step-by-step production deployment on Vercel.

---

## 🤝 Contact & Socials

**Tausif Ansari** — *Full Stack Developer*  
Surat, Gujarat, India 🇮🇳

<p>
  <a href="https://github.com/Tausif-Ansari-10">
    <img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" />
  </a>
  <a href="https://linkedin.com/in/tausif-ansari-">
    <img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" />
  </a>
  <a href="mailto:t.ansari85112@gmail.com">
    <img src="https://img.shields.io/badge/Email-EA4335?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" />
  </a>
</p>

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

<div align="center">
  <p>Handcrafted with ❤️ by <a href="https://github.com/Tausif-Ansari-10">Tausif Ansari</a></p>
</div>
