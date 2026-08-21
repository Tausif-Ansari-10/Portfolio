# ⚡ Upstash Redis Setup & Diagnostic Guide

This guide explains how Upstash Redis is integrated into the portfolio to power real-time, atomic visitor analytics and how to configure or troubleshoot it.

---

## 1. 🌟 How It Works

The portfolio tracks visitor counts atomically using **Upstash Redis Serverless REST API**:

1. **Unique Visitor Tracking**: When a visitor lands on the site, a one-way fingerprint hash of their IP and user-agent is sent to `/api/views/increment`.
2. **Atomic Set Operations**: Redis adds the hash to a daily sliding window set `portfolio:visited_ips` with a 24-hour expiration.
3. **Atomic Counter**: If the visitor is new within that 24-hour window, Redis executes an atomic `INCR portfolio:views` command.
4. **Resilient Local Fallback**: If Redis credentials are not provided or if the Upstash REST endpoint is temporarily unreachable, the system automatically falls back to an in-memory counter with zero crashes or UI delays.

---

## 2. 🔑 Step-by-Step Upstash Redis Setup

### Step 1: Create an Upstash Database
1. Go to [Upstash Console](https://console.upstash.com/) and sign in with GitHub or Google.
2. Click **Create Database**.
3. Choose a name (e.g. `portfolio-redis`) and select your closest primary region (e.g., `AWS - ap-south-1` for Mumbai / India).
4. Click **Create**.

### Step 2: Retrieve REST API Credentials
1. In your newly created database dashboard, scroll down to the **REST API** section.
2. Select the **`.env`** tab.
3. Copy the two generated lines:
   ```env
   UPSTASH_REDIS_REST_URL="https://your-database.upstash.io"
   UPSTASH_REDIS_REST_TOKEN="your_upstash_rest_token_here"
   ```

### Step 3: Add to Environment Variables
1. Paste these values into your local `.env` file.
2. For production, add them to your **Vercel Project Settings** under **Environment Variables**.
3. Restart your local Next.js dev server:
   ```bash
   pnpm dev
   ```

---

## 3. 📊 Redis Keyspace Architecture

| Key | Type | TTL | Purpose |
| :--- | :--- | :--- | :--- |
| `portfolio:views` | `integer` (String) | Persistent | Total cumulative atomic view count. |
| `portfolio:visited_ips` | `Set` | 24 Hours | Hashes of visitor fingerprints to prevent duplicate increments. |

---

## 4. 🛠️ Troubleshooting

### Issue: View count shows fallback number
- **Cause**: `UPSTASH_REDIS_REST_URL` or `UPSTASH_REDIS_REST_TOKEN` is missing or invalid.
- **Solution**: Verify the values in `.env` match your Upstash console. Ensure there are no trailing slashes or quotes.

### Issue: Local development view counter doesn't increment on refresh
- **Cause**: The 24-hour deduplication window is active for your IP/User-Agent.
- **Solution**: Test incrementing with a bypass parameter:
  ```bash
  curl -X POST http://localhost:3000/api/views/increment?force=true
  ```
