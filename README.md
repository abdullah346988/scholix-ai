# SCHOLIX AI — GHS Mano Chak

Free AI study companion for **Government High School Mano Chak (GHS Mano Chak)**,
Classes 6–10, BISE Gujranwala. Founded by **Abdullah Gondal**.

Node.js + Express, server-rendered HTML (SEO friendly), flat file layout
(no folders — upload every file to the GitHub repository root).

## Pages

`/` Home · `/about` · `/ai-tutor` · `/books` · `/papers` · `/guess-papers` ·
`/blog` · `/blog/<slug>` · `/contact` · `/privacy` · `/sitemap.xml` ·
`/robots.txt` · `/llms.txt` · hidden admin (default `/gondal-admin`)

Old InfinityFree `.php` URLs redirect to the new clean URLs.

## Run locally

```bash
npm install
ADMIN_PASSWORD=your-password npm start
# http://localhost:3000  (admin: /gondal-admin)
```

## Environment variables (Vercel → Settings → Environment Variables)

| Name | Purpose |
|---|---|
| `ADMIN_PASSWORD` | Hidden admin panel password (required) |
| `ADMIN_SECRET` | Long random string for signing the admin login cookie |
| `ADMIN_PATH` | Secret admin address, e.g. `sx-panel-1234` (optional) |
| `SITE_URL` | Live site URL, e.g. `https://scholix-ai.vercel.app` |
| `GEMINI_API_KEY` | Google Gemini key for the AI Tutor |
| `GEMINI_MODEL` | Optional, default `gemini-2.0-flash` |
| `GOOGLE_SITE_VERIFICATION` | Search Console HTML-tag verification code |
| `GITHUB_TOKEN` + `GITHUB_REPO` | Optional: admin saves commit `content.json` to GitHub so changes persist on Vercel (`GITHUB_REPO` = `owner/repo`, `GITHUB_BRANCH` default `main`) |

Never put real passwords or API keys in code or in GitHub. Environment
variables only.

## Editing content

Everything (books, papers, guess papers, blog posts, FAQ, founder, school,
SEO text) lives in `content.json` and can be edited from the hidden admin
panel — no code changes needed. The panel also has export/import backup and
an advanced JSON editor.

## SEO

Titles/descriptions target “SCHOLIX AI”, “GHS Mano Chak” and “Government High
School Mano Chak”. JSON-LD includes WebSite, EducationalOrganization (the
school) with founder Person Abdullah Gondal, FAQPage and BlogPosting.
`llms.txt` describes the school, founder and pages for Google AI / Gemini.
Ranking is decided by Google; submit `sitemap.xml` in Search Console and add
the site link to school/founder profiles to help.
