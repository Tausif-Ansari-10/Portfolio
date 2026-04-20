# 🌌 Tausif Ansari | Modern Portfolio

A premium, high-performance developer portfolio built with **Next.js 16**, **React 19**, and **Tailwind CSS 4**. This project features a sleek dark mode aesthetic, smooth motion effects, and a production-ready serverless architecture.

![Portfolio Preview](/public/assets/portfolio-preview.svg)

## ✨ Key Features

- **💎 Premium Design**: Sleek dark-themed UI with glassmorphism, custom mesh gradients, and modern typography.
- **⚡ Next.js 16 (Turbopack)**: Leveraging the latest Next.js features for ultra-fast builds and optimal SEO performance.
- **🎭 Framer Motion 12**: Integrated smooth micro-interactions, scroll-reveal animations, and layout transitions.
- **✉️ Contact System**: Fully functional, rate-limited contact form powered by **Nodemailer** and Next.js API routes.
- **📊 View Counter**: Real-time project and page view tracking using **Upstash Redis** (Serverless).
- **📱 Responsive Architecture**: Fluid layouts optimized for everything from mobile devices to ultra-wide monitors.
- **🔍 SEO & Socials**: Pre-configured metadata, OpenGraph tags, and semantic HTML5 for maximum reach.
- **🛠️ Type Safety**: Built with **TypeScript 6** for a robust and maintainable development experience.

## 🛠️ Tech Stack

### Frontend
- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Animations**: [Framer Motion 12](https://www.framer.com/motion/)
- **Icons**: [React Icons](https://react-icons.github.io/react-icons/) & [Lucide](https://lucide.dev/)

### Backend & Infrastructure
- **Serverless**: Next.js API Routes
- **Database**: [Upstash Redis](https://upstash.com/)
- **Email**: [Nodemailer](https://nodemailer.com/)
- **Deployment**: [Vercel](https://vercel.com/)

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js 20+ 
- npm or pnpm

### 2. Installation
```bash
# Clone the repository
git clone https://github.com/Tausif-Ansari-10/Portfolio.git

# Navigate to the project directory
cd Portfolio

# Install dependencies
npm install
```

### 3. Environment Configuration
Create a `.env` file in the root directory and fill in the following variables:

```env
# Email Configuration (Nodemailer)
SMTP_HOST=your_smtp_host
SMTP_USER=your_email@example.com
SMTP_PASS=your_app_password

# Analytics (Upstash Redis)
UPSTASH_REDIS_REST_URL=your_upstash_url
UPSTASH_REDIS_REST_TOKEN=your_upstash_token
```

### 4. Local Development
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the application.

---

## 📦 Project Structure

```text
├── src/
│   ├── app/           # Next.js App Router (Pages & API)
│   ├── components/    # Reusable UI Components
│   ├── lib/           # Utility functions & API clients
│   └── styles/        # Global CSS & Tailwind Config
├── public/            # Static assets (images, icons)
├── scripts/           # Maintenance and helper scripts
└── package.json       # Project dependencies and scripts
```

## 🧪 Development Workflow

- `npm run check`: Run ESLint and TypeScript validation.
- `npm run build`: Generate a production-optimized build.
- `npm run lint`: Identify and fix linting issues.
- `npm run typecheck`: Validate TypeScript types without emitting files.

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## 🤝 Contact

**Tausif Ansari**  
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Tausif-Ansari-10)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/tausif-ansari/)

---
Handcrafted with ❤️ by [Tausif Ansari](https://github.com/Tausif-Ansari-10)
