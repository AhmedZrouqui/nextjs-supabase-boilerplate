import { NextResponse } from "next/server";

import { getStripe } from "@/lib/stripe/server";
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

  const { data: billingCustomer } = await supabase
    .from("billing_customers")
    .select("stripe_customer_id")
    .eq("id", user.id)
    .maybeSingle();

  if (!billingCustomer?.stripe_customer_id) {
    return NextResponse.redirect(
      new URL("/settings/billing?error=no_customer", request.url),
      303,
    );
  }

  const stripe = getStripe();
  const session = await stripe.billingPortal.sessions.create({
    customer: billingCustomer.stripe_customer_id,
    return_url: `${getOrigin(request)}/settings/billing`,
  });

  return NextResponse.redirect(session.url, 303);
}
