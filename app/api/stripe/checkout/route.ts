import { NextResponse } from "next/server";

import {
  getBillingStateForUser,
  isActiveSubscription,
} from "@/lib/billing/subscription";
import { getStripe, getStripePriceId } from "@/lib/stripe/server";
import { createClient } from "@/lib/supabase/server";

function getOrigin(request: Request) {
  const origin = request.headers.get("origin");

  if (origin) {
    return origin;
  }

  const url = new URL(request.url);
  return `${url.protocol}//${url.host}`;
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, onboarding_completed")
    .eq("id", user.id)
    .single();

  if (!profile?.onboarding_completed) {
    return NextResponse.redirect(new URL("/onboarding", request.url), 303);
  }

  const stripe = getStripe();
  const priceId = getStripePriceId();
  const { billingCustomer, subscription } = await getBillingStateForUser(
    supabase,
    user.id,
  );

  if (isActiveSubscription(subscription)) {
    return NextResponse.redirect(new URL("/settings/billing", request.url), 303);
  }

  let customerId = billingCustomer?.stripe_customer_id;

  if (!customerId) {
    const customer = await stripe.customers.create({
      email: user.email ?? undefined,
      name: profile.full_name ?? undefined,
      metadata: {
        user_id: user.id,
      },
    });

    customerId = customer.id;

    const { error } = await supabase.from("billing_customers").insert({
      id: user.id,
      stripe_customer_id: customerId,
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
  }

  const origin = getOrigin(request);
  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer: customerId,
    line_items: [
      {
        price: priceId,
        quantity: 1,
      },
    ],
    allow_promotion_codes: true,
    success_url: `${origin}/settings/billing?checkout=success`,
    cancel_url: `${origin}/settings/billing?checkout=cancelled`,
    metadata: {
      user_id: user.id,
    },
    subscription_data: {
      metadata: {
        user_id: user.id,
      },
    },
  });

  if (!session.url) {
    return NextResponse.json(
      { error: "Stripe did not return a checkout URL." },
      { status: 500 },
    );
  }

  return NextResponse.redirect(session.url, 303);
}
