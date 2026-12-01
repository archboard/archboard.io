# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Mostly teachers, office staff, school administrators and IT staff, many of them non-technical. They usually arrive while comparing Archboard against school-software vendors they already distrust: per-seat pricing, multi-year contracts, "contact sales" pricing.

Each role comes for a different answer (see `Roles.astro`):
- Teachers and office staff want to see the app working before anything else.
- Administrators want the price before the meeting, and need to pay by purchase order.
- IT staff want to read the code and know they can run it themselves.

Secondary audience: people who might contribute ideas or code, with or without AI tools, including non-coders.

## Product Purpose

archboard.io is the marketing site for Archboard, which builds open-source apps for education and beyond. It explains that the apps and source code are free, that hosting is paid with a published price, and how to get involved.

Success right now, in priority order:
1. The visitor tries the Tidal PTC demo.
2. The visitor asks about hosting, through pricing, the quote page or billing.

Contributing matters, but it comes after these two.

## Positioning

The apps are free and open source, and nothing is held back. Archboard earns money only from optional hosting, with prices on the page. That means no seats, no contracts and no sales call. It is founder-led: Grant, after 10 years of building school software. It is built around PowerSchool, where schools already keep their records. A vendor that charges for the app itself can't honestly say this.

## Operating Context

- Apps: **Tidal PTC** is the flagship and the only product ready today. It handles parent-teacher conference scheduling, works with PowerSchool and has a public demo. Hosted pricing starts at $450 a year, and districts are capped at $4,000. **Harbor Help Desk** is in progress. It is a self-hosted helpdesk with automations, is not school-specific, and has no hosting price yet.
- Buyers pay by PO. Self-hosting docs live at tidalptc.com.
- Contributions go through GitHub pull requests, and every change is reviewed. The contributor starter prompt names only Tidal PTC for now.
- App data, links and prices live in `src/data/apps.ts`.

## Capabilities and Constraints

- One static page plus a 404 page, built with Astro 7 and Tailwind 4 and served from Cloudflare. No UI framework, SSR adapter or client router. JS is small and vanilla.
- No third-party scripts, trackers, embeds or remote fonts without asking. Fonts are self-hosted.
- "Free" means the apps and source code. Hosting is never free, and the apps never require it.
- Undecided or open: the Harbor Help Desk URL, a founder photo, and any `[bracketed]` placeholder copy.

## Brand Commitments

- Name: Archboard. Every product uses the same "A" mark (`Logo.astro`) with its own gradient. App colors come from each app's sign-in page.
- Voice: plain, blunt, a little funny, and on the reader's side ("School software got weird."). Short sentences. No enterprise jargon. Technical terms get explained or handed to "your IT person".
- Grant's first-person note in `Founder.astro` is edited only at Grant's request.
- Education leads, but not every product is school-only.

## Evidence on Hand

- Public GitHub repos at github.com/archboard. tidal-ptc had 6 stars as of 2026-12-01.
- The Tidal PTC live demo at demo.tidalptc.app.
- Published hosting prices in `src/data/apps.ts`.
- Real schools use Tidal PTC (Grant confirmed 2026-12-01), so "Used in real schools." is true. No school names are cleared for public use yet.
- **None yet:** named customer schools, testimonials, quotes, usage numbers, or compliance certifications (FERPA, SOC 2 and so on). Never invent or suggest any of these.

## Product Principles

1. Show, don't pitch: a working demo and a real price beat any claim.
2. Be on the reader's side against vendor nonsense, without fake comparisons. Vendor prices are described in words, never made-up numbers.
3. Each visitor gets a straight path to their own answer: demo, price, or code.
4. Honest about scope: one ready product, others in progress.

## Accessibility & Inclusion

No formal standard is promised. The site follows the rules in AGENTS.md: 4.5:1 contrast, 44px targets, a visible focus outline, reduced-motion support, correct heading and landmark order, and no horizontal scroll at phone width.
