# Morningtide — Repository Instructions

> Instructions for Copilot CLI and AI coding assistants working in this repository.
> Read this file before making any changes.

---

## Practice identity

- **Practice name:** Morningtide (also "Morningtide Consulting and Collective")
- **Clinician:** Dr. Heather Cornett, Ph.D.
- **Canonical domain:** `morningtidecc.com`
- **Contact email:** `info@morningtidecc.com`
- **Never use:** `morningtideconsulting.com` — wrong domain. Grep for it after any edit.
- **Linked group practice:** [Twilight Psychology](https://twilightpsychology.com) (Dr. Cornett's KY practice)

---

## Key differentiators — reinforce these in all copy

These are the strongest selling points and must be prominently emphasized, not buried:

1. **8+ years, 1,000+ evaluations** — including complex, multi-diagnosis cases across the nation; through Twilight Psychology and Morningtide
2. **7 business days report turnaround** — from last testing session to written report (most practices take weeks)
3. **No waitlist** — most clients seen within days of inquiry, not months
4. **No insurance billing, no prior authorizations, no payer time constraints** — self-pay; scope is shaped by the clinical question
5. **Medication-aware evaluations** — M.S. in Clinical Psychopharmacology (in progress, NMSU); consider the pharmacological effects of controlled substances and other medications that may interfere with psychological or physiological functioning during testing and in interpreting differential diagnosis
6. **High-masking adults and older teens** — the core specialty; adults who've been missed, dismissed, or told they're "too high-functioning"
7. **Differential diagnosis expertise** — ADHD, autism, AuDHD, complex overlapping presentations, SPMI
8. **PDA-informed evaluations** — a rare, highly specialized strength; consider demand avoidance, Pervasive Drive for Autonomy, masking, shutdown, burnout, and low-pressure testing; PDA is not a standalone DSM-5 diagnosis

---

## Geography and licensure

- **Licensed in:** New Mexico, Kentucky
- **PSYPACT:** Telepsychology credentials for interstate clients in eligible states
- **Current base:** New Mexico (completing M.S. at NMSU, Las Cruces; expected 2027)
- **KY practice base:** Twilight Psychology, Kentucky — contextual credential and evaluation-volume foundation
- **NM primary service area:** Albuquerque (page: `/albuquerque`), also Santa Fe, Las Cruces
- **KY content policy:** Do not create Kentucky state or city landing pages; keep KY mentions in `/about` and clinician credentials
- **Never say** the practice is exclusively NM-focused — KY and PSYPACT reach are equally important

---

## Data constants — always use these, never hardcode

Located in `src/data/`:

```ts
credentials.assessmentExperience  // '8+ years'
credentials.twilightEvaluations   // '1,000+'
credentials.reportTurnaround      // '7 business days'
credentials.cliniciansSupervised  // '8+'
rates.evaluation.standard.price   // standard flat fee
rates.evaluation.complexHourlyRate.price  // hourly rate
```

---

## Copy and content standards

### Voice
- Direct, warm, and clinically confident — not overly formal
- Acknowledge complexity without being dismissive
- Never oversell or make guarantees about diagnostic outcomes

### Mobile-first copy rules
- **No text blobs on mobile** — break paragraphs to ≤ 3 sentences max
- Use bullet lists (with visual markers) for multi-item content, not flowing prose
- Use `<ul>` with `flex gap-2 items-start` and a brand dot (`h-1.5 w-1.5 rounded-full bg-brand`) for inline lists
- FAQ sections should use `<details>/<summary>` accordion pattern — no JS required

### SEO
- Target organic SEO first: "ADHD evaluation adults", "autism evaluation high-masking", "AuDHD evaluation", "psychological evaluation no waitlist", "ADHD autism evaluation 7 days"
- Local SEO is limited to `/albuquerque` for NM service-area language
- Each page needs a unique, keyword-rich `<title>` (≤ 60 chars) and `description` (≤ 155 chars)
- Titles should include key terms + "Morningtide" at the end
- Include `credentials.reportTurnaround` and no-waitlist messaging in page descriptions where relevant

### FAQ sections
- Homepage (`/`) has a full FAQ section targeting organic search
- Kentucky is mentioned only as licensure and Twilight Psychology context; do not create local landing-page copy
- Use `<details>/<summary>` with `group-open:rotate-45` on the `+` indicator
- Always suppress the default marker: `details summary::-webkit-details-marker { display: none; }`

---

## Component patterns

### CTA buttons
Every CTA button with `bg-accent` or `bg-(--color-accent)` **must** include:
```
min-h-11 items-center transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg
focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color]
```

### Brand icon wrap
Icons in feature cards use the `.brand-icon-wrap` class (defined in `components.css`).

### Cards
- `AnimatedCard` for interactive/linked cards
- `FadeIn` wrapping `.premium-card` for static feature blocks
- Always `rounded-4xl` for card border-radius

### AtAGlance component
- Used for key-facts summary at top of most pages
- Always put turnaround + no-waitlist in the first two slots for maximum scan-value
- `src/components/AtAGlance.astro` — accepts `eyebrow`, `title`, `items[]`

### TrustSignals component
- Lives just below hero on the homepage
- Shows 4 key metrics: evaluations count, years experience, report turnaround, no waitlist
- Uses `grid-cols-2 lg:grid-cols-4` for mobile-first 2-column layout

---

## ARIA and accessibility

- Every `<section>` needs either `aria-labelledby` (pointing to an `id` on its heading) or `aria-label`
- Decorative icons: always `aria-hidden="true"`
- Bullet dot markers: always `aria-hidden="true"`
- Skip link present in `Layout.astro` — do not remove
- Interactive elements need visible focus styles (`focus-visible:outline-*`)
- `<details>/<summary>` FAQs: add `role="list"` to the wrapper and `role="listitem"` to each `<details>` for screen reader compatibility
- Images: meaningful `alt` text; never empty `alt` for content images
- Form inputs: always labeled (see `InquiryForm.tsx`)

---

## Performance

- Google Fonts: loaded only via `<link media="print" onload>` pattern in `Layout.astro` — **never** `@import url(...)` in CSS files (render-blocking)
- The `<link rel="preload" ... crossorigin>` for fonts is required alongside the print/onload link
- Hero image: `loading="eager"` and `fetchpriority="high"` on the LCP image
- Lazy load all below-fold images: `loading="lazy"`
- Avoid large JS bundles on static pages — use `client:visible` for React components

---

## OG image rules

- `og:image` is only rendered in `SEO.astro` when an image is explicitly passed — no fallback to a non-existent file
- When `og:image` is present, always include: `og:image:width` (1200), `og:image:height` (630), `og:image:alt`, `twitter:image:alt`

---

## Security

- All user input (name, email, practice, service, message) passes through `escapeHtml()` in `src/pages/api/contact.ts` before interpolation into HTML email body
- Security headers live exclusively in `src/middleware.ts` — do not duplicate elsewhere
- Never commit secrets, tokens, or credentials

---

## Thin content — pages to avoid

- Do not create pages with fewer than ~300 words of unique content
- If a page is primarily just a CTA with no substantive content, merge it into an existing page
- The `/pricing` page is intentionally minimal (rates only) — acceptable as a utility page

---

## Page inventory

| Route | Purpose |
|-------|---------|
| `/` | Homepage — primary conversion page |
| `/about` | Dr. Cornett bio, credentials, training |
| `/albuquerque` | NM local SEO — virtual evaluations |
| `/specialties` | Evaluation focus areas (ADHD, autism, AuDHD, SPMI) |
| `/fees-and-process` | Pricing and process walkthrough |
| `/clinician-consultation` | The Collective — clinician peer consultation |
| `/ceu` | Continuing education for clinicians |
| `/pricing` | Consultation session rates (utility page) |
