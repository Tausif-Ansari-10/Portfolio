# 🚀 Modern Developer Portfolio

A premium, high-performance developer portfolio built with **Next.js 16**, **TypeScript**, and **Tailwind CSS**. Designed with a focus on rich aesthetics, smooth animations, and production-ready architecture.

![Portfolio Preview](/public/assets/portfolio-preview.svg)

## ✨ Features

- **💎 Premium Design**: Sleek dark mode with glassmorphism, custom gradients, and modern typography.
- **⚡ Next.js 15+ (Turbo)**: Leveraging the latest Next.js features for optimal performance and SEO.
- **🎭 Framer Motion**: Smooth micro-interactions and scroll-based reveal animations.
- **✉️ Contact System**: Fully functional contact form powered by **Nodemailer** and an API route.
- **📊 View Counter**: Real-time project view tracking using **Upstash Redis**.
- **📱 Fully Responsive**: Optimized for all devices, from mobile phones to ultra-wide displays.
- **🔍 SEO Optimized**: Implements metadata, OpenGraph tags, and semantic HTML5.
- **🛠️ Type Safe**: Built with **TypeScript** for robust and maintainable code.

## 🛠️ Tech Stack

- **Frontend**: [Next.js](https://nextjs.org/), [React](https://reactjs.org/), [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/), [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [React Icons](https://react-icons.github.io/react-icons/), [Lucide React](https://lucide.dev/)
- **Backend/API**: Next.js API Routes (Node.js runtime)
- **Database**: [Upstash Redis](https://upstash.com/) (Serverless Redis)
- **Email**: [Nodemailer](https://nodemailer.com/)
- **Notifications**: [Sonner](https://sonner.stevenly.me/)

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd frontend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Environment Setup
Copy the `.env.example` file to `.env` and fill in your credentials.

```bash
cp .env.example .env
```

| Key | Description |
| :--- | :--- |
| `SMTP_HOST` | Your email SMTP server (e.g., `smtp.gmail.com`) |
| `SMTP_USER` | Your email address |
| `SMTP_PASS` | Your email app password |
| `UPSTASH_REDIS_REST_URL` | Upstash Redis connection URL |
| `UPSTASH_REDIS_REST_TOKEN` | Upstash Redis REST token |

### 4. Run Locally
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Deployment

### Deploying to Vercel

The easiest way to deploy is using the [Vercel Platform](https://vercel.com/new).

1. Push your code to GitHub.
2. Import the repository into Vercel.
3. Add the **Environment Variables** in the Vercel project settings.
4. Vercel will handle the rest!

## 🧪 Development Commands

- `npm run build`: Production build and validation.
- `npm run lint`: Run ESLint to find issues.
- `npm run typecheck`: Run TypeScript compiler for type validation.
- `npm run check`: Runs both lint and typecheck.

## 📄 License

This project is licensed under the MIT License.

---

Handcrafted with ❤️ by [Tausif Ansari](https://github.com/tausif-ansari)
