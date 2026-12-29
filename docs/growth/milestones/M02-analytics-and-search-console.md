# M02 · Analytics + Search Console (baseline)

**Status:** ⏳ In progress · **Week:** 1 (target 2026-12-31) · **Issue/PR:** #59 / #60

## Goal

Know where visitors come from and what they read, for free, and get a 7-day baseline.

## Code

- [x] Cloudflare Web Analytics beacon in the root layout, loaded only when `NEXT_PUBLIC_CF_ANALYTICS_TOKEN` is set
- [x] README documents the env var
- [x] CHANGELOG entry

## Owner

- [ ] Cloudflare dashboard → Web Analytics → Add a site → `www.shyamenk.space` → copy the token
- [ ] Vercel → Project → Settings → Environment Variables → `NEXT_PUBLIC_CF_ANALYTICS_TOKEN` (Production + Preview) → redeploy
- [ ] Google Search Console: add the domain property (DNS TXT record in Hostinger), submit `https://www.shyamenk.space/sitemap.xml`
- [ ] Bing Webmaster Tools: import from Search Console
- [ ] Request indexing for the 3 observability posts

## Acceptance criteria

- [ ] Visits show up in Cloudflare within an hour of deploy
- [ ] Sitemap status in Search Console is "Success"
- [ ] Baseline written below after 7 days

## Result / baseline (fill after 7 days)

- Visitors/week: _
- Top 3 pages: _
- Top 3 referrers: _
