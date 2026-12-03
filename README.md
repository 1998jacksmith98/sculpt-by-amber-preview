# Sculpt by Amber

A mobile-first website concept by Halfpenny Digital for Amber Warne, a Pilates instructor in Beckenham. The site introduces Amber, explains reformer and mat Pilates, and links visitors to her studio timetable or email.

## Run locally

Use Node.js 22+ and npm.

```sh
npm ci
npm run dev
```

Open [localhost:43627](http://localhost:43627). The main site runs without credentials or external services.

```sh
npm run lint
npm run build
npm run typecheck
```

## Library preview

Set `LIBRARY_DEMO_PASSWORD` and `LIBRARY_DEMO_SESSION_KEY` in `.env.local` (see `.env.example`) or as server-only variables on the review deployment. Generate the session key with `openssl rand -hex 32`. Open `/library` and sign in as `halfpenny` using the configured review password.

The shared sign-in is for review only. It issues a four-hour session cookie; both the library page and the video endpoint check the signed session. Missing demo configuration or setting `SITE_URL` for the launch deployment disables the demo. This does not create member accounts, take payments, or let Amber grant or revoke access individually.

`library-media/` contains smaller, silent demos from solo reels 02–04 in the content pack. They are served through the signed-in video route, not from `public/`; the Instagram originals and their GitHub copies are already public. Replace the sample reels with separately approved class recordings in private video storage and replace the demo sign-in with individual member access before selling any classes.

## Content and launch

- `lib/site.ts` holds the contact details and the live reformer timetable link. Visitors enquire directly with Amber for mat Pilates; the site does not assume a current mat venue, schedule or price.
- `affiliatePicks` in `lib/site.ts` uses the original tracked links and codes from `brand/AFFILIATES.md`. Before launch, confirm with Amber that the partnerships are current and that these links and codes can be used on her website.
- `BRIEF.md`, `photos/`, `videos/`, `brand/` and `reviews/` retain the original content pack. The site serves optimised photos and preview posters from `public/images/`.
- The site defaults to `noindex, nofollow`; Vercel Preview deployments stay that way even if `SITE_URL` is set. For the approved public launch, set `SITE_URL` to the canonical HTTPS origin in the Vercel Production environment and deploy again. That enables the canonical URL, sitemap and Pilates service structured data.
- Before launch, confirm the mat schedule and approved copy and photography with Amber. There are no invented client reviews, prices or qualifications.
