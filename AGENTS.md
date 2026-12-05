# AGENTS.md — Syamjith Portfolio Project Conventions

## Overview
This is Syamjith's developer portfolio built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS v4**, and **GSAP**. It includes a public portfolio, a server-backed contact form, and a protected `/admin` dashboard.

## Architecture & Directory Structure
- `src/app/` — Next.js App Router pages, layouts, metadata, `sitemap.ts`, `robots.ts`, and API routes (`src/app/api/...`).
- `src/components/` — Modular React components (`layout/`, `sections/`, `ui/`, `admin/`).
- `src/lib/` — Server-side utilities:
  - `auth.ts` — HMAC-SHA256 signed HTTP-only cookie session verification, role-based authorization, login rate limiting, CSRF origin checks, and password/scrypt verification.
  - `storage.ts` — Data persistence layer supporting MongoDB (when `MONGODB_URI` is configured) with an automatic local JSON store fallback (`data/portfolio.json`, `data/messages.json`).
  - `validation.ts` — Input validation & sanitization for contact submissions and admin mutations.
- `src/data/` — Default seed data (`defaultPortfolio.ts`) preserving existing projects, skills, and FAQs.
- `src/types/` — Shared strict TypeScript interfaces (`portfolio.ts`).
- `public/images/` & `public/fonts/` — Static assets and self-hosted fonts.

## Coding Rules
1. **Strict TypeScript**: Avoid `any`. Type all props, API payloads, and data models explicitly.
2. **Design System**:
   - Apple-inspired minimalism: monochrome palette (black, white, neutral greys) with subtle hairline borders and generous whitespace.
   - Support both light and dark modes via CSS variables and `.dark` class on `<html>`, persisted in `localStorage`.
   - Avoid excessive gradients, neon colors, or unnecessary glassmorphism.
3. **Animations**:
   - Use GSAP (`gsap` + `@gsap/react` / `ScrollTrigger`) for scroll-triggered reveals, subtle parallax, and hero choreography.
   - Always wrap GSAP animations in `gsap.context()` and respect `prefers-reduced-motion: reduce`.
4. **Security**:
   - Never expose `ADMIN_PASSWORD`, `ADMIN_PASSWORD_HASH`, `AUTH_SECRET`, or `MONGODB_URI` in client components or `NEXT_PUBLIC_*` variables.
   - All `/api/admin/*` routes must verify the signed HTTP-only admin session cookie, role (`admin`), and request origin on the server.
   - Contact form submissions must validate fields, enforce a honeypot & rate limit, and process server-side.
5. **Honesty & Content**:
   - Do not invent professional experience, certifications, fake metrics, or fictional projects.
   - Preserve Syamjith's real contact details, social links, and existing projects (`Filmfy`, `E-Commerce`).
6. **Verification**:
   - Run `npx tsc --noEmit`, `npm run lint`, and `npm run build` after changes and fix all errors.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
