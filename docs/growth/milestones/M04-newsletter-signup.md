# M04 · Newsletter signup on Resend

**Status:** ⏳ Started early (action + form shipped in #67) · **Week:** 1 (target 2027-01-04) · **Issue/PR:** —

## Goal

Every post ends with a way to subscribe. Subscribers get the checklist straight away.

## Code

- [x] `subscribe` server action: validation + honeypot + min-fill-time, notifies the owner, adds to a Resend audience when `RESEND_AUDIENCE_ID` is set (#67)
- [ ] Welcome email from `contact@shyamenk.space` with the checklist link (same branded template style)
- [ ] `<NewsletterSignup />` at the end of every post, on `/blog`, and on the home Writing section
- [x] Checklist CTA uses the inline form (#67)
- [ ] Unit tests for validation and the email template
- [ ] README: `RESEND_AUDIENCE_ID`

## Owner

- [ ] Resend → Audiences → create "Newsletter" → copy the ID → Vercel env `RESEND_AUDIENCE_ID` (then confirm a test signup appears; Resend has been moving audiences to contacts/segments, so check the endpoint still works)
- [ ] Sign up yourself with a second address and check the welcome email (Gmail web + mobile)

## Acceptance criteria

- [ ] A test signup appears in the Resend audience
- [ ] The welcome email arrives with a working checklist link
- [ ] Bots that trip the honeypot are silently dropped
