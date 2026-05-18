import { Resend } from "resend";

import { env } from "@/lib/env/server";

type SendEmailInput = {
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
  from?: string;
  replyTo?: string | string[];
  idempotencyKey?: string;
};

type SendEmailResult =
  | {
      skipped: true;
      reason: string;
    }
  | {
      skipped: false;
      id: string;
    };

let resend: Resend | null = null;

export function getResendClient() {
  if (!env.RESEND_API_KEY) {
    return null;
  }

  if (!resend) {
    resend = new Resend(env.RESEND_API_KEY);
  }

  return resend;
}

export function getRequiredResendClient() {
  const client = getResendClient();

  if (!client) {
    throw new Error("Missing required environment variable: RESEND_API_KEY");
  }

  return client;
}

export async function sendEmail(input: SendEmailInput): Promise<SendEmailResult> {
  const client = getResendClient();
  const from = input.from ?? env.RESEND_FROM_EMAIL;

  if (!client) {
    return {
      skipped: true,
      reason: "RESEND_API_KEY is not configured.",
    };
  }

  if (!from) {
    return {
      skipped: true,
      reason: "RESEND_FROM_EMAIL is not configured.",
    };
  }

  const { data, error } = await client.emails.send(
    {
      from,
      to: input.to,
      subject: input.subject,
      html: input.html,
      text: input.text,
      replyTo: input.replyTo,
    },
    input.idempotencyKey
      ? {
          idempotencyKey: input.idempotencyKey,
        }
      : undefined,
  );

  if (error) {
    throw new Error(error.message);
  }

  if (!data?.id) {
    throw new Error("Resend did not return an email id.");
  }

  return {
    skipped: false,
    id: data.id,
  };
}
