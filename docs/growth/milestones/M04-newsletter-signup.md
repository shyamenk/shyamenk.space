# M04 · Newsletter signup on Resend

**Status:** ⬜ Not started · **Week:** 1 (target 2027-01-04) · **Issue/PR:** —

## Goal

Every post ends with a way to subscribe. Subscribers get the checklist straight away.

## Code

- [ ] `subscribe` server action: validation + honeypot + min-fill-time (same as the contact form), adds the contact to a Resend audience
- [ ] Welcome email from `contact@shyamenk.space` with the checklist link (same branded template style)
- [ ] `<NewsletterSignup />` at the end of every post, on `/blog`, and on the home Writing section
- [ ] Switch the checklist's `cta.primary` (currently a waitlist email link) to the signup form
- [ ] Unit tests for validation and the email template
- [ ] README: `RESEND_AUDIENCE_ID`

## Owner

- [ ] Resend → Audiences → create "Newsletter" → copy the ID → Vercel env `RESEND_AUDIENCE_ID`
- [ ] Sign up yourself with a second address and check the welcome email (Gmail web + mobile)

## Acceptance criteria

- [ ] A test signup appears in the Resend audience
- [ ] The welcome email arrives with a working checklist link
- [ ] Bots that trip the honeypot are silently dropped
