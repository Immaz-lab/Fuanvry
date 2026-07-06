# Funavry Technologies — Website

Marketing website for **Funavry Technologies**, an AI-first software company.
Built as a modern, sleek, light-themed single-page experience.

## Tech stack

- **[Next.js 14](https://nextjs.org/)** (App Router) + TypeScript
- **[Tailwind CSS](https://tailwindcss.com/)** for styling and the design system
- **[Framer Motion](https://www.framer.com/motion/)** for scroll and entrance animations
- **[Lucide](https://lucide.dev/)** for icons (SVG, never emoji)
- Google Fonts: **Space Grotesk** (display) + **Inter** (body)

## Design system

- **Theme:** light, clean white / off-white canvas with subtle aurora gradients
- **Signature color:** indigo `#4F46E5` with violet + cyan accents
- **Motion:** 150–300ms hover transitions, scroll-reveal, `prefers-reduced-motion` honored
- **Accessibility:** WCAG AA contrast, keyboard focus rings, skip-to-content link, semantic landmarks
- **Responsive:** tuned for 375 / 768 / 1024 / 1440px breakpoints

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

## Production build

```bash
npm run build
npm run start
```

## Project structure

```
app/
  layout.tsx        # fonts, metadata, skip link
  page.tsx          # section composition
  globals.css       # design tokens + component classes
  icon.svg          # favicon
  robots.ts, sitemap.ts
components/
  sections/         # Navbar, Hero, Services, Approach, Process, Work, …
  ui/               # Reveal, SectionHeading, Logo
lib/
  data.ts           # editable site content (services, stats, testimonials, …)
```

## Editing content

All copy — services, stats, industries, process steps, testimonials, and case
studies — lives in [`lib/data.ts`](./lib/data.ts). The contact form in
`components/sections/Contact.tsx` is front-end only; wire the `handleSubmit`
handler to your backend, CRM, or an email service to receive submissions.
