import { NextResponse } from "next/server";

import { getRequiredResendClient } from "@/lib/email/send-email";
import {
  markEmailWebhookEventProcessed,
  prepareEmailWebhookEvent,
} from "@/lib/email/webhook-events";
import { env } from "@/lib/env/server";

function requireEnv(name: "RESEND_FROM_EMAIL" | "RESEND_FORWARD_TO_EMAIL" | "RESEND_WEBHOOK_SECRET") {
  const value = env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

export async function POST(request: Request) {
  const resend = getRequiredResendClient();
  const payload = await request.text();
  const id = request.headers.get("svix-id");
  const timestamp = request.headers.get("svix-timestamp");
  const signature = request.headers.get("svix-signature");

  if (!id || !timestamp || !signature) {
    return NextResponse.json({ error: "Missing webhook headers" }, { status: 400 });
  }

  let event: ReturnType<typeof resend.webhooks.verify>;

  try {
    event = resend.webhooks.verify({
      headers: {
        id,
        signature,
        timestamp,
      },
      payload,
      webhookSecret: requireEnv("RESEND_WEBHOOK_SECRET"),
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Invalid webhook";
    return NextResponse.json({ error: message }, { status: 400 });
  }

  const eventState = await prepareEmailWebhookEvent({ event, id });

  if (eventState.duplicate) {
    return NextResponse.json({ received: true, duplicate: true });
  }

  if (event.type === "email.received") {
    const { error } = await resend.emails.receiving.forward({
      emailId: event.data.email_id,
      from: requireEnv("RESEND_FROM_EMAIL"),
      passthrough: true,
      to: requireEnv("RESEND_FORWARD_TO_EMAIL"),
    });

    if (error) {
      throw new Error(error.message);
    }
  }

  await markEmailWebhookEventProcessed(id);

  return NextResponse.json({ received: true });
}
