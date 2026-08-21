# 🧪 QA Test Cases & Verification Matrix

This document provides the complete Quality Assurance (QA) verification matrix and test procedures for **Tausif Ansari's Portfolio**.

---

## 1. 📋 Automated Test Suites

### 1.1 Type Safety & Static Analysis
```bash
# Run strict TypeScript compilation check (noEmit)
pnpm run typecheck

# Run flat ESLint configuration check
pnpm run lint

# Combined verification command
pnpm run check
```

### 1.2 Production Build Verification
```bash
# Verify production bundle compilation and static generation
pnpm run build
```

---

## 2. 📱 Responsive Viewport Testing Matrix

| Viewport | Dimension | Target Devices | Expected Behavior |
| :--- | :--- | :--- | :--- |
| **Mobile (Small)** | 320px - 375px | iPhone SE, Galaxy S8 | Single column, compact padding, mobile hamburger menu. |
| **Mobile (Standard)**| 375px - 480px | iPhone 14/15, Pixel 7 | Fluid typography, touch-friendly 48px tap targets. |
| **Tablet** | 768px - 1024px | iPad, Galaxy Tab | 2-column project grids, horizontal skill tabs, full navbar. |
| **Desktop (Standard)**| 1280px - 1440px | MacBooks, 1080p monitors | 3D interactive hero card with spring physics, custom cursor enabled. |
| **Desktop (Ultra-Wide)**| 1920px+ | 4K Displays, Ultrawide | Centered container constraint (max-w-7xl), crisp vector assets. |

---

## 3. 🎯 Feature Verification Procedures

### 3.1 3D Interactive Hero Card & IST Clock
- [x] Cursor movement tilts the 3D card smoothly on desktop.
- [x] Card tilt is disabled on touch/mobile devices for optimum touch response.
- [x] Live IST Clock updates every second showing current time in Asia/Kolkata timezone.
- [x] Copy buttons for email and quick info trigger success toast notifications with Sonner.

### 3.2 Dynamic Visitor Counter
- [x] Initial page load calls `/api/views/increment`.
- [x] Counter smoothly animates up from 0 to current count using Framer Motion spring physics.
- [x] Fallback counter activates smoothly if Upstash Redis credentials are not configured.

### 3.3 Interactive Project Showcase
- [x] Category filter tabs smoothly switch between `All` and specific categories.
- [x] GitHub repository and live deployment links open in new tabs with `rel="noopener noreferrer"`.
- [x] Project preview images load with priority and proper aspect ratio.

### 3.4 Interactive Skills Matrix
- [x] Switching categories (Frontend, Backend, Database, Tools) triggers smooth entry/exit animations.
- [x] Skill gauges animate their percentage widths smoothly upon tab switch.
- [x] High quality SVG tech stack icons render with zero pixelation.

### 3.5 Career Timeline
- [x] Timeline bar draws downward progressively as the user scrolls into view.
- [x] Tags and company external links open safely.

### 3.6 Contact Form & SMTP Dispatch
- [x] Validation prevents empty form submissions and validates email format.
- [x] Success state provides instant feedback and clears form fields.
- [x] Server-side HTML escaping prevents injection in dispatched emails.
