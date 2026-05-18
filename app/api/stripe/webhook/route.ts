import { NextResponse } from "next/server";
import type Stripe from "stripe";

import { getStripe, getStripeWebhookSecret } from "@/lib/stripe/server";
import {
  markStripeWebhookEventProcessed,
  prepareStripeWebhookEvent,
} from "@/lib/stripe/webhook-events";
import {
  upsertStripePaymentFromCheckoutSession,
  upsertStripePaymentIntent,
} from "@/lib/stripe/payment-sync";
import {
  syncCheckoutSessionSubscription,
  upsertStripeSubscription,
} from "@/lib/stripe/subscription-sync";

export async function POST(request: Request) {
  const stripe = getStripe();
  const webhookSecret = getStripeWebhookSecret();
  const signature = request.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  const body = await request.text();
  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Invalid webhook";
    return NextResponse.json({ error: message }, { status: 400 });
  }

  const eventState = await prepareStripeWebhookEvent(event);

  if (eventState.duplicate) {
    return NextResponse.json({ received: true, duplicate: true });
  }

  switch (event.type) {
    case "checkout.session.completed":
      await syncCheckoutSessionSubscription(event.data.object);
      await upsertStripePaymentFromCheckoutSession(event.data.object);
      break;
    case "payment_intent.payment_failed":
    case "payment_intent.succeeded":
      await upsertStripePaymentIntent(event.data.object);
      break;
    case "customer.subscription.created":
    case "customer.subscription.updated":
    case "customer.subscription.deleted":
      await upsertStripeSubscription(event.data.object);
      break;
    default:
      break;
  }

  await markStripeWebhookEventProcessed(event.id);

  return NextResponse.json({ received: true });
}
