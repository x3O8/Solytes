# Solytes.com — Conversion, UX & Design Playbook

**Prepared for:** Solytes (`https://www.solytes.com`)  
**Date:** 20 December 2026  
**Scope:** Tailored audit of the current Solytes codebase, marketplace benchmarks (Amazon, Flipkart, eBay), buyer psychology, design system choices, consistency rules, and prioritized roadmap.

---

## 1. Executive Summary

Solytes already has a clean visual foundation, a 25-product catalog, WhatsApp quick actions, a live Quote Basket drawer, a solar savings calculator, and a simplified enquiry form. The biggest remaining gap between **good design** and **maximum conversion** is **reducing buyer uncertainty** across two distinct funnels:

| Funnel | Ticket Size | Buyer Question | Optimal Conversion Path |
|---|---|---|---|
| **Solar Lighting (Products)** | ₹1,299 – ₹7,499 / unit | "Which model fits my area, what are the real specs, when does it arrive, and what is the warranty?" | Product page → Specs + Proof → `Add to quote` / `Buy now` / `WhatsApp` |
| **Rooftop Solar & EPC (Projects)** | Lakhs | "Can I trust this team with my roof/site, and how much will I save?" | Calculator (`₹` savings + payback) → Callback → Free site visit |

---

## 2. What Is Already Implemented in the Codebase

- **Top navigation (`components/site-header.tsx`):** `Products`, `Projects`, `Gallery`, `About`, centered Solytes logo, click-to-call phone link (`75610 28248`), orange `Get a quote` CTA, inline header `<search>` bar, and live Quote Basket drawer trigger with count badge.
- **Full-bleed bright banner (`app/page.tsx`):** 4 daylight hero product photos with custom per-slide `objectPosition`, factual featured badges (no undated fake discounts), `View product` + `WhatsApp us` CTAs, and crisp dark `<` `>` arrow controls.
- **Trust strip (`app/page.tsx`):** `Established 2018 · Calicut`, `Serving 7 cities across Kerala`, dynamic `25 solar lighting models`, and `GST invoice · Free site visit`.
- **Explore products row (`app/page.tsx`):** Single-row 5-column desktop grid with category filter pills, `object-fit: contain` + `mix-blend-mode: multiply` floating product images, subtle `-8deg` tilt on street light cards, real spec chips, and one-tap WhatsApp quote buttons.
- **Floating WhatsApp & mobile thumb bar (`components/whatsapp-fab.tsx`):** Desktop `#25D366` WhatsApp FAB and mobile sticky bottom bar (`Call` · `WhatsApp` · `Get quote`).
- **Quote Basket drawer (`components/quote-basket.tsx`):** 3-step progress bar (`1. Add lights` → `2. Review` → `3. Send quote`), quantity steppers, subtotal, itemized **Send quote on WhatsApp** button, and email fallback.
- **Simplified Contact Form (`components/contact-form.tsx` + `lib/enquiries.ts`):** 3 required fields (`Name`, `Phone`, `What do you need?` selectable tiles), optional `Email` & `Site details`, callback time chips (`Now`, `Today evening`, `Tomorrow morning`), orange `Get my free quote` button, and WhatsApp confirmation card.
- **Product Detail Page (`app/products/[slug]/page.tsx`):** `Add to quote` (orange primary CTA), `Ask on WhatsApp`, trust row (`GST invoice`, `Installation support`, `Service across Kerala`, `Bulk orders welcome`), bulk pricing note, `Compare similar` 3-card row, and `Product` + `BreadcrumbList` JSON-LD schema.
- **Savings-led Quick Calculator (`app/page.tsx`):** Displays kW estimate, indicative monthly/yearly ₹ savings, `Get my detailed estimate`, and `Send on WhatsApp`.
- **SEO & Speed basics:** All `chatgpt.site` staging URLs replaced with `https://www.solytes.com` (`app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts`, product schema). Blocking full-screen route loader replaced with a lightweight 3px orange progress bar (`components/page-loading.tsx`).

---

## 3. Buyer Psychology Mapped to Marketplace Practices

| Psychology Principle | Amazon / Flipkart / eBay Pattern | Recommended Solytes Execution |
|---|---|---|
| **Social Proof** | Star ratings, review counts, "Bought in past month", verified photos | Add real Kerala installation counts, named client testimonials (schools, homes, panchayats), Google rating widget, and real customer photos. Never fabricate counts. |
| **Authority & Trust** | "Flipkart Assured", "Amazon's Choice", verified brand badge | Show genuine warranty period, BIS/ISO/MNRE badges you actually hold, GST number, and Calicut office address. |
| **Anchoring & Framing** | Strikethrough MRP (only when real), "Save ₹X", EMI/month | Pair prices with real MRP (if genuine) and add cost-per-year or ₹-saved-vs-grid anchors on rooftop/street lights. |
| **Good / Better / Best (Decoy Effect)** | Tiered models with the middle option highlighted | Group fixtures clearly (e.g., 30W / 60W / 90W / 120W or Nova / DuoBeam / TriBeam) and tag the true top-seller **"Most popular"**. |
| **Choice Overload (Hick's Law)** | Category tiles, filters, "Best sellers", guided selectors | With 25 products, add a 2-step **"Find my light"** selector (Space type + Mounting height → 2 recommended models). |
| **Loss Aversion & Risk Reversal** | Easy returns, 7-day replacement, clear warranty | Put exact warranty years, replacement workflow, and "Free site assessment · No obligation" next to every buy/quote button. |
| **Reciprocity** | Free delivery, free guides, free tools | Upgrade the calculator into a downloadable/WhatsApp PDF estimate report gated behind name + phone. |
| **Cognitive Ease / Fluency** | Identical card anatomy, predictable CTA spot, plain specs | Keep image → category → title → 2 specs → price → action in the exact same order across every card. |
| **Commitment & Consistency** | Wishlist → Cart → Checkout micro-steps | Use progressive commitment: `Add to quote` → `Add mounting pole?` → `Send quote on WhatsApp`. |
| **Peak-End Rule** | Reassuring post-order confirmation screen | On form submission, confirm exact callback window + instant WhatsApp handoff link (already live; add automated email/WhatsApp reply once webhook is wired). |
| **Mental Accounting** | Monthly EMI framing | Show indicative monthly electricity bill savings beside estimated system cost on `/calculator`. |
| **Fitts's Law (Thumb Zone)** | Sticky bottom mobile purchase bar | Already live globally; add a PDP-specific sticky bar showing `[Price] [Add to quote]` when scrolling past specs on mobile. |

---

## 4. Complete Design System & Color Choices

### 4.1 Role-Based Color Palette

Every color has **one job** — never mix action colors with decorative accents:

| Token | Hex | Role | Psychological Reason |
|---|---|---|---|
| **Primary Action (CTA)** | `#F05A1A` | Primary buttons (`Get a quote`, `Add to quote`, `View product`, `Submit`) | Matches the Solytes logo's warm solar orange; highest visual energy and contrast against neutral light surfaces. |
| **Primary Hover** | `#D84A0E` | Hover/pressed state of primary buttons | Clear tactile feedback; darkens to deepen WCAG AA contrast with white text. |
| **Brand Earth / Assurance** | `#4D6A54` | Active filter chips, trust ticks, savings numbers, checkmarks | Signals sustainability, solar reliability, and "safe / verified". |
| **Surface (Canvas)** | `#FFFFFF` / `#F5F6F2` | Page background & product card backdrops | Keeps product photos clean and scannable; `mix-blend-mode: multiply` blends white studio cutouts seamlessly. |
| **Primary Ink** | `#1F2C26` | Headings, navigation, prices | Crisp high readability without harsh pure black. |
| **Secondary Ink** | `#627066` | Supporting copy, spec labels, notes | Quiet visual hierarchy so titles and prices stand out first. |
| **Border** | `#DDE5DA` | Card outlines, dividers, inputs | Soft separation without heavy drop-shadow clutter. |
| **WhatsApp Green** | `#25D366` | WhatsApp buttons **only** | Instant user recognition — one-tap familiarity in India/Kerala. |

> **Contrast Check Note:** Bright `#F05A1A` with white `#FFFFFF` text sits near ~3.3:1 contrast for small normal-weight text. Keep primary CTA text bold (`650–700`, `13–15px`) or darken `--primary` slightly to `#C9440C` (~5.1:1 with white) if you want strict WCAG AA 4.5:1 across all body-sized button labels.

### 4.2 Typography & Sizing Scale

- **Body & UI:** `Manrope` (clean geometric sans, crisp `tabular-nums` for prices and spec tables).
- **Display accent:** `Bodoni Moda` / `Space Grotesk` sparingly — avoid mixing more than 2 weights/families per view.
- **Standard e-commerce sizing (now applied):**
  - Container: `min(1440px, calc(100% - clamp(16px, 3vw, 48px) * 2))` centered (`margin-inline: auto`).
  - Header height: `70px` desktop (`54px` scrolled), `62px` mobile.
  - Full-bleed hero banner: `clamp(270px, 26vw, 345px)` desktop so the **header + banner + trust strip + Explore products heading + single row of 5 products** all fit cleanly above the fold.
  - Card anatomy: `4 / 3` media box (`object-fit: contain` + `mix-blend-mode: multiply`), concise 13.5px title, max 2 spec chips, tabular 14px price, right-aligned WhatsApp + View link.
  - Touch targets: `>= 44px` on mobile action bar, form buttons, and interactive pills.

### 4.3 Consistency Rules

1. **One naming format across the entire catalog:** `Brand + Series/Wattage + Type` (e.g., `Solytes 60W Multi-Window Solar Street Light` — consider adding wattages to the original 8 names: Nova, TriBeam, DuoBeam, Shield, Halo, Solar Brick, Focus, Arc).
2. **One primary button style:** Orange `#F05A1A` pill/rounded button strictly for the main conversion action on each screen. Secondary actions stay outlined or neutral green/surface.
3. **Identical image framing:** Every street light uses consistent tilt/scale inside its box; zero cut-off fixtures.
4. **Honest labels only:** Never display fake strikethrough prices, undated "Limited offer" tags, invented ratings, or unverified stock counts (India's CCPA dark-patterns guidelines prohibit false urgency).
5. **Consistent phone & contact info:** Primary call/WhatsApp: `+91 75610 28248`; secondary phone: `+91 85473 68348`; email: `info@solytes.com`.

---

## 5. High-Impact Improvements Still Remaining

### Priority 1 — Data & Content Gaps (Do First)
- [ ] **Fill numeric specs on the original 8 products** in `lib/products.ts` (Nova, TriBeam, DuoBeam, Shield, Halo, Solar Brick, Focus, Arc) — replace `"Site and lighting-plan specific"` with real watts, lumens, battery, panel, IP rating, backup hours, and warranty.
- [ ] **Complete `Solytes 300W Solar Flood Light` specs** (LED count, panel wattage, lamp dimensions).
- [ ] **Capture unique images for each variant** where products currently share studio images (ABS flood 25W–300W, Aluminium flood 100W/200W, Lens street 50W/200W/300W). Add a **2nd installed/night-time lifestyle image** per product for PDP galleries and card hover states.
- [ ] **Connect form backend:** Configure `SOLYTES_SHEETS_WEBHOOK_URL` and `SOLYTES_SHEETS_WEBHOOK_TOKEN` in production so `/api/enquiries` saves every lead reliably (and trigger an instant email/WhatsApp alert to the sales team).
- [ ] **Verify Instagram link** (`https://instagram.com/solytes`) and confirm which phone number is primary WhatsApp (`+91 75610 28248` vs `+91 85473 68348`).
- [ ] **Publish real policy pages:** `/privacy`, `/terms`, `/shipping-and-returns`, `/warranty` and link them in the footer.

### Priority 2 — Conversion Features (Weeks 2–4)
- [ ] **PDP multi-image gallery + zoom + short dusk demo video** (20–40s clip showing brightness & installation).
- [ ] **Add Pincode Delivery Checker** on PDPs (e.g., Kerala serviceable districts + estimated dispatch time).
- [ ] **Add `Compare up to 3` bar** on `/products` so B2B/panchayat buyers can compare wattage, battery, panel, backup, and price side by side.
- [ ] **Add "Shop by Need" visual tiles** (`Internal roads`, `Gates & compounds`, `Gardens & paths`, `Farms & estates`, `Parking & yards`, `Institutions & panchayats`).
- [ ] **Add Social Proof section** on the homepage before FAQ: real Google review rating link, 3–4 Kerala project case studies (`location · system size · outcome`), and customer photos/testimonials.
- [ ] **Expand FAQ objections** (`warranty & service`, `monsoon backup hours`, `GST invoice & payment terms`, `subsidy paperwork`, `delivery outside Calicut`) + add `FAQPage` JSON-LD schema.
- [ ] **Upgrade `/calculator`** with payback period estimate, net-metering/subsidy eligibility note (verified against latest KSEB/PM Surya Ghar terms), and optional WhatsApp PDF report capture.
- [ ] **Replace `mailto:` newsletter form** (`components/newsletter-panel.tsx`) with a real email list endpoint or WhatsApp updates opt-in.

### Priority 3 — Scale & Optimisation (Weeks 5–12)
- [ ] **Direct Online Checkout (optional retail lane):** Add Razorpay/Cashfree (UPI, cards, COD) for single-unit orders under ₹10,000 while keeping `Add to quote` for bulk (5+ units) and EPC projects.
- [ ] **Analytics & Heatmaps:** Install **GA4** (`view_item`, `add_to_quote`, `click_whatsapp`, `click_call`, `calculator_complete`, `submit_enquiry`, `search`) and **Microsoft Clarity** (free mobile session recordings).
- [ ] **Local SEO landing pages:** Dedicated pages targeting `solar street lights Kochi`, `rooftop solar Calicut`, `solar flood lights Thrissur / Kannur / Kottayam`.
- [ ] **Malayalam toggle** for key landing, calculator, and contact sections to widen trust and reach across Kerala.

---

## 6. A/B Testing & Measurement Plan

Track baseline metrics for 2 weeks **before** running tests:
- **Enquiry conversion rate:** Enquiries ÷ sessions
- **WhatsApp / Call CTR:** Clicks ÷ sessions
- **Product-to-quote rate:** `add_to_quote` ÷ PDP views
- **Calculator lead rate:** Submissions ÷ completed calculations
- **Search zero-result rate:** Empty searches ÷ total searches
- **Mobile Core Web Vitals:** Target `LCP ≤ 2.5s`, `INP ≤ 200ms`, `CLS ≤ 0.1`

Suggested first 5 tests (change one variable at a time, minimum 2 weeks each):
1. **Hero format:** Bright product showcase carousel vs. static two-lane outcome hero (`Estimate my savings` + `Shop solar lights`).
2. **Primary CTA shade:** `#F05A1A` (bright solar orange) vs. `#C9440C` (higher-contrast deep orange).
3. **Product card image:** Clean studio cutout first vs. night-time installed photo first.
4. **Calculator CTA:** `Get my detailed estimate` vs. `Send my ₹ savings report on WhatsApp`.
5. **Social proof placement:** Directly below Trust Strip vs. above FAQ section.

---

## 7. Pre-Launch Checklist

- [ ] Real numeric specs populated for all 25 products (including warranty terms)
- [ ] `/api/enquiries` webhook tested end to end on production
- [ ] All phone numbers (`+91 75610 28248`, `+91 85473 68348`), WhatsApp, email, and Instagram verified live
- [ ] Policy pages live and linked from footer (`/privacy`, `/terms`, `/warranty`, `/shipping-and-returns`)
- [ ] GA4 + Microsoft Clarity events verified firing on desktop and mobile
- [ ] Tested on real mid-range Android over 4G (no horizontal scroll, >=44px tap targets, sticky bar doesn't hide footer)
- [ ] OG / WhatsApp link preview verified on `https://www.solytes.com`
- [ ] Zero fake urgency, fake discounts, or unverified review counts
