# M01 · SEO foundation

**Status:** ✅ Done (2026-12-29) · **Week:** 1 · **Issue/PR:** #57 / #58

## Goal

Make every page discoverable by search engines and feed readers.

## Acceptance criteria

- [x] `/robots.txt` returns 200 and points to the sitemap
- [x] `/sitemap.xml` lists home, blog, projects, about, contact, every post, project and tag
- [x] `/feed.xml` is a valid RSS 2.0 feed, linked from every page via `<link rel="alternate">`
- [x] Every page has a canonical URL
- [x] Posts carry `BlogPosting` JSON-LD; home carries `WebSite` + `Person`
- [x] Verified in production after merge

## Result

robots, sitemap and feed all return 200 on https://www.shyamenk.space; canonical tags confirmed on posts.
