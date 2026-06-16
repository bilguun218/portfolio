# NovaForge

Premium animated website for NovaForge, a futuristic digital creative agency.

## Stack

- Next.js 15 App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- GSAP ScrollTrigger
- Three.js
- Shadcn-style UI primitives
- Playwright smoke verification

## Pages

- `/`
- `/services`
- `/portfolio`
- `/about`
- `/contact`

## Scripts

```bash
npm run dev
npm run lint
npm run build
npm run start
```

## Verification

The project has been checked with:

```bash
npm run lint
npm run build
npm audit --audit-level=moderate
```

Desktop and mobile Playwright screenshots plus WebGL canvas pixel checks are saved in `playwright-artifacts/`.
