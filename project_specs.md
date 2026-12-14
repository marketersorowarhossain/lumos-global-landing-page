# Project Spec — Study in Australia from Bangladesh (Lumos Global landing page)

Status: **APPROVED 12 December 2026 — built, waiting for content sign-off (see `CONTENT_CHECKLIST.md`)**
Date: 12 December 2026

---

## 1. What the app does and who uses it

A single, premium, fully responsive landing page at `/destinations/study-in-australia`. It turns the supplied content document into a page that guides Bangladeshi students and their parents from "Is Australia right for me?" to booking a consultation with Lumos Global.

- **Visitors:** Bangladeshi school leavers (SSC/HSC/A level), graduates going for a master's, and parents who pay for the studies.
- **Business goal:** qualified consultation enquiries.
- **Content source:** Google Doc "SEO Title Tag and Meta Description" (the full content brief). All of its sections, headings (H1/H2/H3), tables, lists, FAQs and the four CTA buttons are kept in their original order and wording.

## 2. Brand (taken from the live lumosglobal.com.au CSS)

| Token | Value | Use |
|---|---|---|
| Primary (amber) | `#FFC107` (`--primary-color`) | Main highlights, accents, primary CTA fill |
| Logo amber | `#FDB522` (`--lomus-color`) | Gradients, accents |
| Amber hover | `#F7BE38` | Hover and focus rings |
| Secondary (ink black) | `#0A0A0A` (`--secondary-color`) | Dark sections, dark CTA buttons |
| Heading ink | `#0F172A` | Headings on light backgrounds |
| Body text | `#333333` / `#334155` | Paragraphs |
| Light backgrounds | `#FFFFFF`, `#F8FAFC`, `#F1F5F9` | Section rhythm |
| Fonts | **Poppins** (headings, buttons), **Manrope** (body) | Same as the live site |
| Buttons | Pill shape (radius 50px), padding 14px 24px | Same as the live site's `.btn` |

No other colours are introduced. Red and purple from the Figma reference are **not** used; its shapes and layouts are rebuilt in amber and black.

## 3. Tech stack

- **Framework:** Next.js (latest, App Router), TypeScript
- **Styling:** Tailwind CSS
- **Fonts:** `next/font/google` (Poppins + Manrope, self-hosted, no layout shift)
- **Icons:** `lucide-react` (line icons, no emoji)
- **Images:** `next/image` (automatic resizing, WebP/AVIF, lazy loading)
- **Animations:** CSS plus a small IntersectionObserver hook (no heavy animation library). All motion is switched off for users with "reduce motion" turned on.
- **Database/Auth:** none. Enquiries go to a webhook (decision C).
- **Hosting:** Vercel

## 4. Pages and user flow

One public page, no login.

Flow: Hero → trust stats → explore sections (sticky "On this page" bar) → mid-page CTAs → FAQs → enquiry form.

Every "Book a Consultation" button scrolls to the on-page enquiry form (`#enquiry`) until a real booking URL is supplied. A sticky bottom bar on mobile keeps "Book a Consultation" one tap away.

### Section plan (order follows the content document)

| # | Section | Design idea |
|---|---|---|
| 0 | Header | Sticky, transparent over the hero, turns solid on scroll. Logo, nav that mirrors the live site, black pill "Book a Consultation" button. Accessible mobile menu. |
| 1 | **Hero (H1)** *(Figma reference)* | Dark ink hero with an Australian photo, floating trust chips, Button 1, a secondary link to "How to apply", and a slim "Last reviewed / Rules change" notice strip. |
| 2 | **Our Achievements** *(Figma reference)* | Counters that count up when scrolled into view, a dotted map of Bangladesh to Australia, amber icon badges. **Only figures you confirm** (see open question A). |
| 3 | On this page | Sticky, horizontally scrollable pill nav that highlights the section you're reading. |
| 4 | Is Australia right for you? | Split layout: "Protections" panel (CRICOS, ESOS, Tuition Protection) against five "Trade-offs" cards. |
| 5 | Choosing course, institution and city | Study-level "ladder" (ELICOS to PhD); three-column comparison of University, TAFE and private college; "Questions to ask" checklist card; text link. |
| 6 | **Top Cities Preferred by Students** *(Figma reference)* | Tall photo cards in a snap carousel with arrows and swipe; hover or tap shows a short description. **Not in the content doc** (see open question B). |
| 7 | Entry requirements | Academic entry as tabs (Bachelor's / Missed entry / Master's / Research). English score table with a toggle (Standard / 10 weeks ELICOS / 20 weeks ELICOS) that highlights the chosen column; turns into cards on mobile. ELICOS callout, documents checklist. |
| 8 | Costs | Four cost blocks; large "AUD 29,710" figure; one-off costs table as cards. **Interactive AUD to BDT budget calculator**: the visitor types their bank's rate, so no unverified exchange rate is shown. |
| 9 | Scholarships | Featured Australia Awards card plus RTP and provider cards; text link. |
| 10 | How to apply | Intake timeline (Semester 1 / Semester 2); nine-step vertical journey with a progress line that fills as you scroll; Button 2. |
| 11 | Student visa (subclass 500) | "Important" notice; core requirements grid; Genuine Student explainer; dated rule-change timeline (2025–2026); official sources link list. |
| 12 | Life as a student | Work-hour tiles (48 hrs/fortnight, unlimited in breaks…); accommodation; rights and help directory. |
| 13 | After graduation | Subclass 485 "spec sheet"; realistic expectations callout. |
| 14 | How Lumos helps | Services; "What we do not do" panel; offices card (Banani / Dhanmondi, linking to /global-offices); Button 3. Institutions and testimonials blocks stay **hidden** until confirmed, as the document instructs. |
| 15 | FAQs | Seven-question accordion: smooth, keyboard accessible, with FAQPage structured data for Google. |
| 16 | Final CTA + enquiry form | "What happens after you enquire" steps, "What to have ready" checklist, the form (Button 4), WhatsApp and office links, privacy link. |
| 17 | Footer | Mirrors the live site's footer links and socials. |

## 5. Data and where it's stored

- **Page content:** typed TypeScript data files in `/lib/content/` (one per section), so text can be edited without touching the layout.
- **Enquiry form:** a thin `/app/api/enquiry` route validates the input on the server and forwards it to the address in `ENQUIRY_WEBHOOK_URL` (your CRM, Zapier/Make, Google Sheet script, etc.).
  - If that variable is not set, the form shows a clear "online enquiries aren't connected yet" message with the WhatsApp and office links. **It never pretends to succeed.**
- **Proposed form fields** (the document marks these as MISSING): Full name\*, Mobile (Bangladesh)\*, Email\*, Study level\*, Preferred intake\*, Field of interest, English test status, Preferred office (Banani / Dhanmondi / Online), Message, Consent checkbox\*. (\* = required.)

## 6. Third-party services

- Google Fonts (self-hosted by Next.js at build time)
- Image source: photos saved into `/public/images`, easy to swap. Hero and campus come from the Lumos website; all ten city photos come from Wikimedia Commons originals at least 4,000 px wide (CC BY / CC BY-SA, credited in the footer). Unsplash was planned but blocks automated downloads.
- Your CRM or webhook (optional, configured later)

## 7. How the document's editor markers are handled

| Marker | What I'll do |
|---|---|
| `[VERIFY: …]` | Keep the text as written; hide the marker on the page; list every item in `CONTENT_CHECKLIST.md` for your team to sign off. |
| `[MISSING: booking URL]` | Buttons go to the on-page form (`#enquiry`). |
| `[MISSING: review date]`, addresses, phone, WhatsApp, form privacy text | Clearly marked placeholders in one config file (`/lib/site-config.ts`), also listed in the checklist. |
| `[CONDITIONAL BLOCK]` institutions, testimonials | Built but switched **off** (no unverified partners or testimonials are shown). |
| SEO title and meta description | Not in the document body. I'll draft them and flag them for your approval. |

## 8. SEO, accessibility and performance

- One H1, a correct H2/H3 hierarchy matching the document, semantic landmarks
- Metadata, Open Graph, canonical URL, `FAQPage` + `BreadcrumbList` structured data
- Statically generated page; images lazy-loaded and sized; target Lighthouse 90+ on mobile
- WCAG AA contrast (amber is used on dark backgrounds or as a fill with dark text, never as small text on white), visible focus states, keyboard-operable accordion, tabs, carousel and menu
- Respects `prefers-reduced-motion`

## 9. What "done" looks like

- [x] Every section, heading, table, list, FAQ and the four CTAs from the document appear in order
- [x] Hero, Achievements and Top Cities follow the Figma reference, restyled in Lumos colours
- [x] Looks right at 1440px, 1024px, 768px and 375px wide
- [x] Accordion, tabs, score toggle, budget calculator, carousel, mobile menu and form all work by mouse, touch and keyboard (tested by simulated click and keyboard; try it on a real phone before launch)
- [x] Form validates, shows friendly errors, and is ready to connect (no fake success)
- [x] `npm run build` passes with no errors; page checked in the browser
- [x] `CONTENT_CHECKLIST.md` lists every VERIFY/MISSING item
- [ ] Lighthouse 90+ on mobile: NOT met yet. Measured 12 Dec 2026 on a local PC (middle of 3 runs): mobile speed 76, desktop speed 97, accessibility 100, SEO 100. Measure again once hosted.
- [ ] CRM webhook connected and content checklist signed off by Lumos

## 10. Decisions (answered 12 Dec 2026)

- **A. Achievement numbers:** use the live website's figures: **20,000+ students guided** (changed from 12,000+ by the client, 14 Dec 2026) and **95% of students received a scholarship**, plus non-numeric facts from the content doc (CRICOS-registered courses only, two Dhaka offices, free counselling). The numbers live in `/lib/site-config.ts` and are listed in `CONTENT_CHECKLIST.md` for sign-off.
- **B. Top Cities:** short, fact-only blurbs (no statistics or rankings) for ten cities, in the client's order (14 Dec 2026): Brisbane, Gold Coast, Newcastle, Sydney, Wollongong, Canberra, Melbourne, Hobart, Adelaide, Perth. Shown on both the Achievements map and the Top Cities cards. Flagged for review.
- **C. Form:** webhook to CRM via `ENQUIRY_WEBHOOK_URL`. No Supabase.
- **D. CTAs:** scroll to the on-page enquiry form (`#enquiry`).
- **E. Slanted bars:** the three-bar decoration was removed from every section at the client's request.
- **F. Browser-extension error:** while developing only, `lib/undo-extension-changes.ts` undoes changes that browser extensions (Urban VPN Proxy, MozBar and similar) make to the page before React starts, which caused a false hydration error. It is not included in the live site.
