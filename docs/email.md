# Email

Transactional email is wired through Resend.

## Files

- `lib/email/send-email.ts`: shared Resend sender.
- `lib/email/templates/welcome.ts`: welcome email template.
- `lib/email/welcome.ts`: welcome email workflow.
- `app/api/resend/webhook/route.ts`: verified Resend webhook endpoint.
- `lib/email/webhook-events.ts`: idempotent email webhook event logging.

## Environment

- `RESEND_API_KEY`
- `RESEND_FROM_EMAIL`
- `RESEND_WEBHOOK_SECRET`
- `RESEND_FORWARD_TO_EMAIL`
- `CONTACT_TO_EMAIL`

`RESEND_FROM_EMAIL` must use a sender address that Resend allows. For production, verify your sending domain in Resend and use an address on that domain.

## Current Flow

After onboarding completes, the app sends a welcome email if Resend is configured. If `RESEND_API_KEY` or `RESEND_FROM_EMAIL` is missing, the email is skipped and onboarding still succeeds.

The public `/contact` page uses `app/contact/actions.ts` and `components/marketing/contact-form.tsx`. It validates input with Zod and React Hook Form, then sends the message to `CONTACT_TO_EMAIL` through Resend. If `CONTACT_TO_EMAIL`, `RESEND_API_KEY`, or `RESEND_FROM_EMAIL` is missing, the page returns a visible error instead of pretending the message was sent.

Inbound email is prepared at `POST /api/resend/webhook`. The route:

- reads the raw request body
- verifies the `svix-*` webhook headers with `RESEND_WEBHOOK_SECRET`
- logs the webhook delivery id in `public.email_events`
- ignores duplicate deliveries
- forwards `email.received` events to `RESEND_FORWARD_TO_EMAIL`

## DNS Setup

Use a dedicated subdomain for transactional email, for example `mail.example.com` or `updates.example.com`. Resend recommends subdomains so sending reputation is isolated from the root domain.

In Resend:

1. Add the sending subdomain.
2. Copy the SPF and DKIM records Resend gives you into DNS.
3. Verify the domain.
4. Add a DMARC TXT record after SPF and DKIM pass.

Starter DMARC record:

```txt
Name: _dmarc.mail.example.com
Type: TXT
Value: v=DMARC1; p=none; rua=mailto:dmarc@example.com;
```

Move from `p=none` to `p=quarantine` or `p=reject` only after production mail is passing SPF, DKIM, and DMARC.

For inbound email, enable receiving on a separate subdomain such as `inbound.example.com` to avoid conflicts with your normal mailbox MX records. Register the production webhook URL:

```txt
https://your-domain.com/api/resend/webhook
```

Select the `email.received` event.

## Adding More Emails

1. Add a template in `lib/email/templates`.
2. Add a workflow helper in `lib/email`.
3. Call `sendEmail` from a Server Action, Route Handler, or background job.
4. Keep email sending server-only.

## Deliverability Checklist

- Use a verified subdomain, not the default test sender, in production.
- Keep SPF, DKIM, and DMARC passing.
- Send transactional emails with clear subjects and minimal links.
- Include a real support address.
- Avoid sending marketing email from the same subdomain as critical product email.
- Test with Gmail, Outlook, and a deliverability checker before launch.

Sources: Resend domain, DMARC, inbound, and webhook documentation.
