# 🚀 Deployment & Production Guide

This guide details the deployment steps, environment configuration checklist, and post-deployment validation for deploying **Tausif Ansari's Portfolio** to Vercel or any modern hosting platform.

---

## 1. ⚙️ Prerequisites

Before deploying, ensure you have:
- A [Vercel account](https://vercel.com) connected to your GitHub repository.
- An [Upstash Redis](https://console.upstash.com) serverless database.
- A Gmail account with an App Password (or custom SMTP provider) for the contact form.

---

## 2. 🔐 Environment Variables Checklist

Set these environment variables in your **Vercel Project Settings > Environment Variables**:

| Variable | Required | Description | Example |
| :--- | :---: | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Yes | Canonical domain of your portfolio | `https://tausif-ansari.vercel.app` |
| `NEXT_PUBLIC_GITHUB_LINK` | Yes | GitHub profile URL | `https://github.com/Tausif-Ansari-10` |
| `NEXT_PUBLIC_LINKEDIN_LINK` | Yes | LinkedIn profile URL | `https://linkedin.com/in/tausif-ansari-` |
| `NEXT_PUBLIC_RESUME_LINK` | Optional | Google Drive or PDF link for resume modal | `https://drive.google.com/file/d/.../view` |
| `NEXT_PUBLIC_PROJECT_1_GITHUB` | Optional | GitHub repository for Project 1 | `https://github.com/Tausif-Ansari-10/SMC_Frontend` |
| `NEXT_PUBLIC_PROJECT_2_GITHUB` | Optional | GitHub repository for Project 2 | `https://github.com/Tausif-Ansari-10/Portfolio` |
| `NEXT_PUBLIC_PROJECT_2_LIVE` | Optional | Live preview URL for Project 2 | `https://tausif-ansari.vercel.app` |
| `UPSTASH_REDIS_REST_URL` | Optional | Upstash Redis REST endpoint URL | `https://your-db.upstash.io` |
| `UPSTASH_REDIS_REST_TOKEN` | Optional | Upstash Redis REST authentication token | `your_token_here` |
| `SMTP_HOST` | Optional | SMTP Host server (default: `smtp.gmail.com`) | `smtp.gmail.com` |
| `SMTP_PORT` | Optional | SMTP Port (`587` for TLS, `465` for SSL) | `587` |
| `SMTP_USER` | Optional | Authenticated email address | `your_email@gmail.com` |
| `SMTP_PASS` | Optional | SMTP app-specific password | `xxxx xxxx xxxx xxxx` |
| `CONTACT_EMAIL` | Optional | Email to receive contact inquiries | `t.ansari85112@gmail.com` |

---

## 3. 🚀 Deploying to Vercel

### Option A: Via GitHub Integration (Recommended)
1. Push your latest code to the `main` branch:
   ```bash
   git push origin main
   ```
2. Vercel will automatically detect the push, run `pnpm run check`, and deploy the production build.

### Option B: Via Vercel CLI
```bash
# Preview deployment
pnpm run deploy:preview

# Production deployment
pnpm run deploy:prod
```

---

## 4. ✅ Post-Deployment Verification Checklist

1. [ ] Check canonical URL resolution and OpenGraph image generation: `https://your-domain.com/opengraph-image`
2. [ ] Test visitor counter increments on the hero card.
3. [ ] Submit a test message on the contact form and verify receipt in your email inbox.
4. [ ] Verify resume modal preview and download functionality.
5. [ ] Run a Google Lighthouse audit (target: 95+ across Performance, Accessibility, Best Practices, and SEO).
