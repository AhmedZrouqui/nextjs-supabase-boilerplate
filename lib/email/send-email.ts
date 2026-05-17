import { env } from "@/lib/env/server";

type SendEmailInput = {
  to: string;
  subject: string;
  html: string;
};

export async function sendEmail(input: SendEmailInput) {
  // TODO: Wire this to Resend when transactional email is needed.
  // Use env.RESEND_API_KEY, validate the sender domain, and keep templates in code.
  if (!env.RESEND_API_KEY) {
    console.info("Email skipped because RESEND_API_KEY is not configured.", {
      to: input.to,
      subject: input.subject,
    });
    return { skipped: true };
  }

  throw new Error("Resend email delivery is not implemented yet.");
}
