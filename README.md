# Events Party Supplies

Brand-forward marketing site + customer booking flow + staff admin console for
**Events Party Supplies** — Foam Daddy cannons, mega inflatable slides, flavored
ice bars, balloon installations and more.

## Stack

- **React 19** + **TypeScript 6** + **Vite 8**
- **Tailwind CSS v4** (CSS-first `@theme` tokens)
- **Framer Motion** — page transitions, scroll parallax, magnetic cursor
- **React Router v7** (HashRouter — works on GitHub Pages out of the box)
- **localStorage** — booking persistence + admin auth (swap for Supabase in prod)

## Routes

| Path | Description |
|------|-------------|
| `/` | Hero, signature offerings, packages, testimonials, CTA |
| `/products` | All services (filterable) |
| `/products/:slug` | Service detail + related |
| `/gallery` | Past event lightbox |
| `/book` | Multi-step booking flow with calendar |
| `/about` | Brand story + values |
| `/contact` | Inquiry form (saved to localStorage) |
| `/admin` | Staff login |
| `/admin/dashboard` | KPIs, upcoming events, service mix chart |
| `/admin/bookings` | Browse, filter, update status, delete |
| `/admin/inventory` | Service catalog + booking velocity |

### Demo admin credentials

```
admin@eventsps.com
partytime
```

## Local development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
npm run preview  # serve dist/
```

## Deployment

Auto-deploys to GitHub Pages on push to `main` via `.github/workflows/deploy.yml`.
Vite `base` is computed from the repo name at build time.

## License

© Events Party Supplies. All glitter reserved.
