import { NextResponse } from "next/server";

import { requireApiUser } from "@/lib/auth/api";
import { getOrCreateStripeCustomer } from "@/lib/stripe/customers";
import { getStripe, getStripeOneTimePriceId } from "@/lib/stripe/server";

function getOrigin(request: Request) {
  const origin = request.headers.get("origin");

  if (origin) {
    return origin;
  }

  const url = new URL(request.url);
  return `${url.protocol}//${url.host}`;
}

export async function POST(request: Request) {
  const { error, supabase, user } = await requireApiUser();

  if (error) {
    return error;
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
  const customerId = await getOrCreateStripeCustomer({
    email: user.email,
    name: profile.full_name,
    stripe,
    supabase,
    userId: user.id,
  });
  const origin = getOrigin(request);

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    customer: customerId,
    line_items: [
      {
        price: getStripeOneTimePriceId(),
        quantity: 1,
      },
    ],
    success_url: `${origin}/settings/billing?checkout=success`,
    cancel_url: `${origin}/settings/billing?checkout=cancelled`,
    metadata: {
      user_id: user.id,
    },
    payment_intent_data: {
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
