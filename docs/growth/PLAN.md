# Growth plan: more visitors + first digital products

Window: **2026-12-29 → 2027-01-28** (30 days). Progress lives in [README.md](README.md); each milestone has its own file in [milestones/](milestones/).

## Where we start (audit, 2026-12-29)

- **Strong:** clear positioning ("production outages into practical lessons"), real numbers on every claim, 11 long posts plus an observability series, a fast static Next.js site, and a contact form on Resend with `contact@shyamenk.space` verified.
- **Missing:** robots.txt, sitemap and RSS (fixed in M1), analytics, any way to capture an email, anything to buy, and a page for engineers rather than hiring managers.
- **No baseline:** there's no traffic data yet, so the first week of M2 numbers is the baseline everything else is measured against.

## Strategy

```
post / LinkedIn / Reddit / search  ──►  post or /resources checklist  ──►  waitlist / newsletter (email)  ──►  $19–79 kit  /  paid audit
        (reach)                     (trust)                  (permission)                (revenue)
```

1. **Own the audience.** Every visitor who leaves without an email is lost. Email capture comes before any promotion.
2. **Sell what you've already done.** The products are cleaned-up versions of real work: the Graviton/Fargate Spot cost cut, the secrets audit, the OIDC + rollback pipeline.
3. **Get distribution from other people's audiences.** Google takes 2–6 months. In the first month, visitors come from LinkedIn, Reddit, dev.to/Hashnode cross-posts (with canonical URLs) and DevOps newsletters.
4. **Validate before building.** Pre-sell Product 1. Fewer than 5 pre-orders means change the offer, not build more.
5. **Free tools only** until revenue exists.

## Product ladder

| Rung           | What                                                                                                                                                   | Price                | Source material              |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------- | ---------------------------- |
| Free           | **AWS Cost Cut Checklist**: the checks behind the ~51% compute cut                                                                                     | email                | Amdrodd cost work            |
| Product 1      | **AWS Cost & Secrets Audit Kit**: checklist, scripts (Graviton readiness, Spot-safe SIGTERM, Secrets Manager duplicate finder), report template        | $19–29 / ₹999–1,499  | cost + secrets audit         |
| Product 2      | **ECS Fargate Production Starter**: Terraform modules (VPC, ALB, ECS, cross-account IAM), OIDC CI/CD with circuit-breaker rollback, CloudWatch → Slack | $49–79               | landing zone + pipeline      |
| Service        | **One-day AWS cost audit** for startups                                                                                                                | ₹25–50K / $500–1,000 | same playbook, done for them |
| Free authority | Kube by Kube course, CostPulse (OSS), the blog                                                                                                         | free                 | existing                     |

## Tool choices (all free to start)

| Need                | Choice                                                                                                 | Why                                              | Fallback                   |
| ------------------- | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------ | -------------------------- |
| Analytics           | **Cloudflare Web Analytics**                                                                           | free, no traffic limit, cookieless, no DNS move  | Umami Cloud (free tier)    |
| Search data         | **Google Search Console** + **Bing Webmaster Tools**                                                   | free, shows real search queries                  | —                          |
| Subscribers + email | **Resend** (Audiences/Contacts + Broadcasts)                                                           | already set up, domain verified, data stays ours | Buttondown / Kit free tier |
| Selling             | **Lemon Squeezy** or **Gumroad** (international, they handle tax); **Razorpay** or **Topmate** for INR | no monthly fee, a cut per sale                   | —                          |
| Cross-posting       | dev.to, Hashnode, Medium (canonical → shyamenk.space)                                                  | borrowed reach, no SEO penalty                   | —                          |

Check current free-tier limits (Resend contacts and broadcasts, payment fees) before relying on them. They change.

## Rules

- **Keep clients anonymous:** no client names, account IDs, hostnames or internal numbers beyond what's already public on the site and LinkedIn.
- Every code change follows the repo flow: issue → `type/N-slug` branch → PR → CI green → squash merge → CHANGELOG entry.
- A milestone is done only when every acceptance box is ticked and its result is written down.

## Targets for day 30 (honest ranges)

| Metric                       | Target                                       |
| ---------------------------- | -------------------------------------------- |
| Unique visitors (30 days)    | 1,000–3,000                                  |
| Email subscribers            | 100–300                                      |
| Blog reader → subscriber     | 2–5%                                         |
| Product 1 pre-orders / sales | 5–20                                         |
| Paid audits                  | 1–2                                          |
| Search Console               | all posts indexed, first impressions showing |
