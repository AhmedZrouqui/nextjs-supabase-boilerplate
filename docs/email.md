# Email

Transactional email is wired through Resend.

## Files

- `lib/email/send-email.ts`: shared Resend sender.
- `lib/email/templates/welcome.ts`: welcome email template.
- `lib/email/welcome.ts`: welcome email workflow.

## Environment

- `RESEND_API_KEY`
- `RESEND_FROM_EMAIL`

`RESEND_FROM_EMAIL` must use a sender address that Resend allows. For production, verify your sending domain in Resend and use an address on that domain.

## Current Flow

After onboarding completes, the app sends a welcome email if Resend is configured. If `RESEND_API_KEY` or `RESEND_FROM_EMAIL` is missing, the email is skipped and onboarding still succeeds.

## Adding More Emails

1. Add a template in `lib/email/templates`.
2. Add a workflow helper in `lib/email`.
3. Call `sendEmail` from a Server Action, Route Handler, or background job.
4. Keep email sending server-only.
