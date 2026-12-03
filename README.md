# Sculpt by Amber

A mobile-first website concept by Halfpenny Digital for Amber Warne, a Pilates instructor in Beckenham. The site introduces Amber, explains reformer and mat Pilates, and links visitors to her studio timetable or email.

## Run locally

Use Node.js 22+ and npm.

```sh
npm ci
npm run dev
```

Open [localhost:43627](http://localhost:43627). No credentials or external services are required to run the site.

```sh
npm run lint
npm run build
npm run typecheck
```

## Content and launch

- `lib/site.ts` holds the contact details and the live reformer timetable link. Visitors enquire directly with Amber for mat Pilates; the site does not assume a current mat venue, schedule or price.
- `affiliatePicks` in `lib/site.ts` uses the original tracked links and codes from `brand/AFFILIATES.md`. Before launch, confirm with Amber that the partnerships are current and that these links and codes can be used on her website.
- `BRIEF.md`, `photos/`, `videos/`, `brand/` and `reviews/` retain the original content pack. Only the four selected web photos and the social card in `public/images/` are served by the site.
- The site defaults to `noindex, nofollow`; Vercel Preview deployments stay that way even if `SITE_URL` is set. For the approved public launch, set `SITE_URL` to the canonical HTTPS origin in the Vercel Production environment and deploy again. That enables the canonical URL, sitemap and Pilates service structured data.
- Before launch, confirm the mat schedule and approved copy and photography with Amber. There are no invented client reviews, prices or qualifications.
