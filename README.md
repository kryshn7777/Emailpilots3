# Email Pilots — Landing Site

Marketing site for **Email Pilots**, a personal outreach & follow-up automation desktop app
(send personalized emails and follow-ups from your own mailbox).

Built with React 19 + Vite + Tailwind v4, GSAP + ScrollTrigger, Lenis, Framer Motion, and
react-three-fiber (three.js).

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build   # outputs to dist/
```

## Deploy

Auto-deploys to **GitHub Pages** on every push to `main` via `.github/workflows/deploy.yml`.

Live: https://kryshn7777.github.io/Emailpilots3/

> One-time setup: repo **Settings → Pages → Source → "GitHub Actions"**.

Copy, pricing, and the feature list live in `src/config.ts` — set `CHECKOUT_URL` to your
Stripe / Lemon Squeezy / Gumroad link.
