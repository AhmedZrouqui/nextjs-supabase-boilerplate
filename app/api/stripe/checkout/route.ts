import { NextResponse } from "next/server";

import { env } from "@/lib/env/server";
import { createClient } from "@/lib/supabase/server";

export async function POST() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // TODO: Create a Stripe Checkout Session here after Stripe is added.
  // Use env.STRIPE_SECRET_KEY, look up the authenticated user's billing record,
  // create the session server-side, then return or redirect to session.url.
  if (!env.STRIPE_SECRET_KEY) {
    return NextResponse.json(
      { error: "Stripe is not configured for this boilerplate yet." },
      { status: 501 },
    );
  }

  return NextResponse.json(
    { error: "Stripe checkout is intentionally not implemented yet." },
    { status: 501 },
  );
}
