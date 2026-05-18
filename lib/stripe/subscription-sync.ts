import type Stripe from "stripe";

import { getStripe } from "@/lib/stripe/server";
import { createAdminClient } from "@/lib/supabase/admin";
import type { Subscription } from "@/lib/supabase/database.types";

function toIso(seconds?: number | null) {
  return seconds ? new Date(seconds * 1000).toISOString() : null;
}

function getCustomerId(subscription: Stripe.Subscription) {
  return typeof subscription.customer === "string"
    ? subscription.customer
    : subscription.customer.id;
}

function getPrimaryItem(subscription: Stripe.Subscription) {
  return subscription.items.data[0];
}

export async function upsertStripeSubscription(
  subscription: Stripe.Subscription,
  userId?: string | null,
) {
  const supabase = createAdminClient();
  const customerId = getCustomerId(subscription);
  const item = getPrimaryItem(subscription);
  let resolvedUserId: string | null | undefined =
    userId ?? subscription.metadata.user_id;

  if (!resolvedUserId) {
    const { data: billingCustomer } = await supabase
      .from("billing_customers")
      .select("id")
      .eq("stripe_customer_id", customerId)
      .maybeSingle();

    resolvedUserId = billingCustomer?.id ?? null;
  }

  if (!resolvedUserId) {
    return null;
  }

  const { error: customerError } = await supabase
    .from("billing_customers")
    .upsert({
      id: resolvedUserId,
      stripe_customer_id: customerId,
    });

  if (customerError) {
    throw new Error(customerError.message);
  }

  const { data, error } = await supabase
    .from("subscriptions")
    .upsert({
      id: subscription.id,
      user_id: resolvedUserId,
      stripe_customer_id: customerId,
      stripe_price_id: item?.price.id ?? null,
      status: subscription.status,
      cancel_at_period_end: subscription.cancel_at_period_end,
      current_period_start: toIso(item?.current_period_start),
      current_period_end: toIso(item?.current_period_end),
    })
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function syncCheckoutSessionSubscription(
  session: Stripe.Checkout.Session,
) {
  if (typeof session.subscription !== "string") {
    return null;
  }

  const stripe = getStripe();
  const subscription = await stripe.subscriptions.retrieve(session.subscription);

  return upsertStripeSubscription(subscription, session.metadata?.user_id);
}

export async function syncLatestStripeSubscriptionForUser({
  stripeCustomerId,
  userId,
}: {
  stripeCustomerId: string;
  userId: string;
}): Promise<Subscription | null> {
  const stripe = getStripe();
  const subscriptions = await stripe.subscriptions.list({
    customer: stripeCustomerId,
    limit: 10,
    status: "all",
  });

  const subscription =
    subscriptions.data.find((item) =>
      ["active", "trialing"].includes(item.status),
    ) ?? subscriptions.data[0];

  if (!subscription) {
    return null;
  }

  return upsertStripeSubscription(subscription, userId);
}
