# AccelMinds Solutions website

The marketing site for [accelmindssolutions.com](https://accelmindssolutions.com), built with Next.js 16 (App Router), TypeScript and Tailwind CSS v4.

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in SMTP values for the contact form
npm run dev                  # http://localhost:3000
```

Production check: `npm run build && npm start`.

## Where things live

| What | File |
|---|---|
| Contact details, nav, stats, platform login URL | `content/site.ts` |
| The 5 programs (text, key areas, duration) | `content/programs.ts` |
| Client logos and testimonials | `content/social-proof.ts`, logos in `public/clients/` |
| Methodology strengths and engagement steps | `content/strengths.ts` |
| FAQs | `content/faq.ts` |
| Brand logo and favicon | `public/brand/`, `app/icon.png`, `app/apple-icon.png` |
| Contact form email sending | `app/api/contact/route.ts` |

Most text changes only need an edit in `content/`.

## Contact form

Enquiries are emailed to `CONTACT_TO` (default `accelminds.contact@gmail.com`) over SMTP. For Gmail:

1. Turn on 2-Step Verification on the Gmail account.
2. Create an App Password (Google Account → Security → App passwords).
3. Set `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=465`, `SMTP_USER=<gmail>`, `SMTP_PASS=<app password>`.

Without these variables, the form opens the visitor's email app with the enquiry pre-filled instead.

## Deploy (Vercel, recommended)

1. Push this folder to a GitHub repository and import it in Vercel.
2. Add the environment variables from `.env.example`.
3. In Vercel → Domains, add `accelmindssolutions.com`, then update the DNS records at the current registrar (Hostinger) as Vercel instructs.

## Notes

- **Contact form:** enquiries go to the Gmail inbox over SMTP once `SMTP_*` is set. Until then, the form opens the visitor's own email app with the enquiry filled in, addressed to `accelminds.contact@gmail.com`.
- **Platform screenshots** in `public/platform/` come from the SR University college-admin view. The admin's name and the leaderboard's student names are blurred.
- **Team bios** live in `content/team.ts` (no photos). Replace a team name with a person's name to list individuals.
- **Figures** in `content/site.ts` (`stats`) are carried over from the previous website.
- **Platform login link:** set `NEXT_PUBLIC_PLATFORM_URL` if the platform moves off `accelminds.duckdns.org`.
