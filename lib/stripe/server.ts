import Stripe from "stripe";

import { env } from "@/lib/env/server";

let stripe: Stripe | null = null;

function requireEnv(name: keyof typeof env) {
  const value = env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

export function getStripe() {
  if (!stripe) {
    stripe = new Stripe(requireEnv("STRIPE_SECRET_KEY"));
  }

  return stripe;
}

export function getStripePriceId() {
  return requireEnv("STRIPE_PRICE_ID");
}

export function getStripeOneTimePriceId() {
  return requireEnv("STRIPE_ONE_TIME_PRICE_ID");
}

export function getStripeWebhookSecret() {
  return requireEnv("STRIPE_WEBHOOK_SECRET");
}
