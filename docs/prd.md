# Lightweight PRD — Personal Portfolio Website

**Product Owner:** Hasby Rifky
**Version:** 1.1 (Content Finalized)
**Date:** 2026-06-24
**Status:** ✅ Ready for Development

---

## 1. Overview

A single-page personal portfolio website that positions **Hasby Rifky** as a senior Fullstack Developer to recruiters, hiring managers, and potential clients.

Primary measure of success: a recruiter understands the value proposition within **5–10 seconds** of landing on the page.

---

## 2. Goals & Non-Goals

### Goals

- Secure job interviews (full-time & remote)
- Attract freelance/contract project leads
- Present personal brand clearly and professionally

### Non-Goals

- Blog or content publishing
- CMS or admin panel
- E-commerce or payment flows
- Multi-language support

---

## 3. Target Audience

| Persona | What They Need |
|---|---|
| Recruiter / TA Specialist | Quick scan: name, role, years of exp, tech stack, contact |
| Hiring Manager / Tech Lead | Evidence of depth: experience timeline, project outcomes |
| Startup Founder / Client | Proof of capability: portfolio, availability, direct contact |

---

## 4. Core Value Proposition (5-second rule)

> **"Hasby Rifky — Fullstack Developer · 9+ Years · Golang · Next.js · React · Available for Full-Time, Remote & Freelance"**

This headline must be legible and prominent at the very top of the page on both desktop and mobile.

---

## 5. Information Architecture

Single scrollable page with anchor-based in-page navigation.

```
/ (Single Page)
├── #home          → Hero
├── #about         → Bio + key facts
├── #experience    → Work timeline
├── #skills        → Tech stack chips
├── #portfolio     → 4 project cards
└── #contact       → Contact form + social links
```

---

## 6. Section Specifications

### 6.1 Hero (`#home`)

**Goal:** Communicate value proposition in ≤ 5 seconds.

| Element | Content |
|---|---|
| Name | `Hasby Rifky` |
| Title | `Fullstack Developer` |
| Tagline | `9+ years building enterprise web applications for Telecommunications & Manufacturing industries` |
| Tech pills | `Golang` · `Next.js` · `React` · `TypeScript` · `PostgreSQL` |
| Availability badge | `Open to Full-Time · Remote · Freelance` |
| Primary CTAs | **Download CV** · **Contact Me** |
| Social icons | GitHub · LinkedIn |

> No profile photo. Use abstract gradient or geometric/code-themed visual.

---

### 6.2 About (`#about`)

**Goal:** Build trust with a brief personal narrative.

| Element | Content |
|---|---|
| Bio | ~3–4 sentences: who I am, what I build, enterprise background, availability |
| Key facts | 9+ yrs exp · Enterprise background · Telco & Manufacturing industries |
| Location | Palembang, Indonesia · Open to Remote |
| CTA | **Download CV** → `docs/CV Hasby Rifky Fullstack.pdf` |

---

### 6.3 Experience (`#experience`)

**Goal:** Prove seniority through a scannable timeline.

| Element | Spec |
|---|---|
| Format | Vertical timeline, latest first |
| Per entry | Company · Role · Date range · 2–3 achievement bullets |
| Emphasis | Quantified impact where possible |
| Scope | Last 3–4 roles (sourced from CV) |
| Source | `docs/CV Hasby Rifky Fullstack.pdf` |

---

### 6.4 Skills (`#skills`)

**Goal:** Give technical decision-makers a fast read of the stack.

| Group | Technologies |
|---|---|
| Languages | Go · TypeScript · JavaScript |
| Frontend | Next.js · React · Tailwind CSS · Bootstrap |
| Backend | REST API · WebSocket · Microservices |
| Database | PostgreSQL · MySQL · SQL Server |
| DevOps / Infra | Docker · Git · Linux |

> Format: Icon + label chips grouped by category. No skill bars or percentages.

---

### 6.5 Portfolio (`#portfolio`)

**Goal:** Demonstrate real-world depth with 4 curated projects.

**Layout:** Card grid — 2 columns desktop, 1 column mobile.

---

#### Project 1 — Industrial Performance Monitoring & Executive Reporting System

| Field | Content |
|---|---|
| Type | Enterprise · Internal Platform |
| Industry | Manufacturing |
| Stack | Golang · Next.js · React · TypeScript · PostgreSQL · SQL Server · MySQL |
| Summary | Internal enterprise platform for near real-time equipment monitoring, threshold-based alerting, trend analysis, and automated executive reporting — replacing manual spreadsheet workflows. |
| Highlights | Equipment heatmap (15-min refresh) · Automated MTD/YTD reports · Production simulation module |
| Confidential | Yes — no live link or screenshots, company name omitted |
| Source | `docs/porto_ipms.md` |

---

#### Project 2 — Enterprise Visitor Monitoring System

| Field | Content |
|---|---|
| Type | Enterprise · Real-Time Dashboard |
| Industry | Manufacturing |
| Stack | Golang · Next.js · React · TypeScript · WebSocket · PostgreSQL |
| Summary | Real-time visitor tracking platform using event-driven architecture (DB trigger → WebSocket), reducing data visibility delay from ~30 minutes to near real-time. |
| Highlights | WebSocket live dashboard · DB trigger pipeline · PostgreSQL query optimization |
| Confidential | Yes — no live link or screenshots, company name omitted |
| Source | `docs/porto_manifest.md` |

---

#### Project 3 — Order & Finance Management System

| Field | Content |
|---|---|
| Type | Business App |
| Industry | Custom Product Business |
| Stack | Next.js · Tailwind CSS · PostgreSQL |
| Summary | Fullstack order and finance management system centralizing orders, production tracking, payments, salaries, delivery, and financial reporting for Partner and Non-Partner customers. |
| Highlights | Partner/Non-Partner order workflows · Salary & expense management · Business analytics dashboard |
| Confidential | No |
| Source | `docs/porto_ggs.md` |

---

#### Project 4 — Wedding Organizer Management Platform

| Field | Content |
|---|---|
| Type | Business App · Multi-role |
| Industry | Wedding & Events |
| Stack | Next.js · Tailwind CSS · PostgreSQL |
| Summary | Centralized platform for a wedding organizer to manage clients, teams, crews, vendors, offerings, tasks, and event schedules with role-based access. |
| Highlights | 3-phase task tracking (pre/event/post) · KPI & crew performance · Role-based access (Owner / HRD / Employee) |
| Confidential | No |
| Source | `docs/porto_baba.md` |

---

### 6.6 Contact (`#contact`)

**Goal:** Make it frictionless to reach out.

| Element | Content |
|---|---|
| Form fields | Name · Email · Message · Send button |
| Form backend | Formspree — `https://formspree.io/f/xpqgqdel` |
| Email | hasbyalkaff@gmail.com |
| WhatsApp | +6282177778701 |
| LinkedIn | linkedin.com/in/hasbyalkaff |
| GitHub | github.com/hasbyalkaff |
| Location | Palembang, Indonesia · Available Remotely |
| CTA | **Schedule a Discussion** → WhatsApp link |

---

## 7. Design Requirements

| Aspect | Spec |
|---|---|
| Theme | Dark mode primary |
| Typography | Inter or Outfit (Google Fonts) |
| Color | Dark bg (`#0d1117` range) + 1 accent (e.g., indigo `#6366f1` or teal `#14b8a6`) |
| Max width | ~1200px content area |
| Animations | Subtle fade/slide-in on scroll only — no blocking loaders |
| Responsiveness | Mobile-first · 375px–1440px · Sticky/hamburger nav on mobile |
| Performance | Lighthouse score ≥ 90 · WebP images · No unnecessary dependencies |

---

## 8. CTAs — Priority Order

| Priority | CTA | Location |
|---|---|---|
| 1 | Download CV | Hero + About |
| 2 | Contact Me | Hero + Contact |
| 3 | Schedule a Discussion (WhatsApp) | Contact |
| 4 | View GitHub | Hero icon + Contact |
| 5 | View LinkedIn | Hero icon + Contact |

---

## 9. SEO Basics

| Element | Value |
|---|---|
| `<title>` | `Hasby Rifky — Fullstack Developer (Golang · Next.js · React)` |
| Meta description | `Fullstack Developer with 9+ years of enterprise experience in Telco & Manufacturing. Specialized in Golang, Next.js, and React. Open to full-time, remote, and freelance opportunities.` |
| Keywords | Fullstack Developer Indonesia · Golang Developer · Next.js Developer · Remote Fullstack |
| OG tags | Title + description + fallback image |
| Semantic HTML | `<h1>` name only · `<h2>` section titles · proper landmark elements |

---

## 10. Out of Scope (v1)

- Profile photo
- Dark/light mode toggle
- Blog / articles
- Analytics dashboard
- CMS
- Authentication

---

## 11. Assets Inventory

| Asset | Path | Status |
|---|---|---|
| CV PDF | `docs/CV Hasby Rifky Fullstack.pdf` | ✅ Ready |
| Portfolio: IPMS | `docs/porto_ipms.md` | ✅ Ready |
| Portfolio: Visitor Monitoring | `docs/porto_manifest.md` | ✅ Ready |
| Portfolio: Order & Finance | `docs/porto_ggs.md` | ✅ Ready |
| Portfolio: Wedding Organizer | `docs/porto_baba.md` | ✅ Ready |
| Contact form | Formspree `https://formspree.io/f/xpqgqdel` | ✅ Ready |
| Profile photo | — | ❌ Not used |

---

## 12. Success Metrics

| Metric | Target |
|---|---|
| Recruiter time-to-value | ≤ 10 seconds |
| CV download | CTA click tracked |
| Contact form | Functional — delivers to hasbyalkaff@gmail.com |
| Mobile usability | No horizontal scroll · all CTAs tappable |
| Page load time | ≤ 2s on 4G mobile |
