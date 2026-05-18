import type Stripe from "stripe";

import { createAdminClient } from "@/lib/supabase/admin";

function getCustomerId(value: Stripe.Customer | Stripe.DeletedCustomer | string | null) {
  if (!value) {
    return null;
  }

  return typeof value === "string" ? value : value.id;
}

async function getUserIdForCustomer(stripeCustomerId: string | null) {
  if (!stripeCustomerId) {
    return null;
  }

  const supabase = createAdminClient();
  const { data } = await supabase
    .from("billing_customers")
    .select("id")
    .eq("stripe_customer_id", stripeCustomerId)
    .maybeSingle();

  return data?.id ?? null;
}

export async function upsertStripePaymentFromCheckoutSession(
  session: Stripe.Checkout.Session,
) {
  if (session.mode !== "payment") {
    return null;
  }

  const stripeCustomerId =
    typeof session.customer === "string" ? session.customer : session.customer?.id ?? null;
  const userId =
    session.metadata?.user_id ?? (await getUserIdForCustomer(stripeCustomerId));

  if (!userId) {
    return null;
  }

  const supabase = createAdminClient();
  const stripePaymentIntentId =
    typeof session.payment_intent === "string"
      ? session.payment_intent
      : session.payment_intent?.id ?? null;
  const paymentRecord = {
    amount_total: session.amount_total,
    currency: session.currency,
    payment_status: session.payment_status,
    status: session.status,
    stripe_customer_id: stripeCustomerId,
    stripe_payment_intent_id: stripePaymentIntentId,
  };

  const { data: existing } = stripePaymentIntentId
    ? await supabase
        .from("payments")
        .select("id")
        .eq("stripe_payment_intent_id", stripePaymentIntentId)
        .maybeSingle()
    : { data: null };

  const query = existing
    ? supabase
        .from("payments")
        .update(paymentRecord)
        .eq("id", existing.id)
        .select("*")
        .single()
    : supabase
        .from("payments")
        .insert({
          id: session.id,
          user_id: userId,
          ...paymentRecord,
        })
        .select("*")
        .single();

  const { data, error } = await query;

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function upsertStripePaymentIntent(intent: Stripe.PaymentIntent) {
  const stripeCustomerId = getCustomerId(intent.customer);
  const userId =
    intent.metadata.user_id ?? (await getUserIdForCustomer(stripeCustomerId));

  if (!userId) {
    return null;
  }

  const supabase = createAdminClient();
  const paymentRecord = {
    amount_total: intent.amount,
    currency: intent.currency,
    payment_status: intent.status,
    status: intent.status,
    stripe_customer_id: stripeCustomerId,
    stripe_payment_intent_id: intent.id,
    user_id: userId,
  };

  const { data: existing } = await supabase
    .from("payments")
    .select("id")
    .eq("stripe_payment_intent_id", intent.id)
    .maybeSingle();

  const query = existing
    ? supabase
        .from("payments")
        .update({
          amount_total: paymentRecord.amount_total,
          currency: paymentRecord.currency,
          payment_status: paymentRecord.payment_status,
          status: paymentRecord.status,
          stripe_customer_id: paymentRecord.stripe_customer_id,
          stripe_payment_intent_id: paymentRecord.stripe_payment_intent_id,
        })
        .eq("id", existing.id)
        .select("*")
        .single()
    : supabase
        .from("payments")
        .insert({
          id: intent.id,
          ...paymentRecord,
        })
        .select("*")
        .single();

  const { data, error } = await query;

  if (error) {
    throw new Error(error.message);
  }

  return data;
}
