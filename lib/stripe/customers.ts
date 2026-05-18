import type Stripe from "stripe";

import { createClient } from "@/lib/supabase/server";

type ServerSupabaseClient = Awaited<ReturnType<typeof createClient>>;

export async function getOrCreateStripeCustomer({
  email,
  name,
  stripe,
  supabase,
  userId,
}: {
  email?: string | null;
  name?: string | null;
  stripe: Stripe;
  supabase: ServerSupabaseClient;
  userId: string;
}) {
  const { data: billingCustomer } = await supabase
    .from("billing_customers")
    .select("stripe_customer_id")
    .eq("id", userId)
    .maybeSingle();

  if (billingCustomer?.stripe_customer_id) {
    return billingCustomer.stripe_customer_id;
  }

  const customer = await stripe.customers.create({
    email: email ?? undefined,
    name: name ?? undefined,
    metadata: {
      user_id: userId,
    },
  });

  const { error } = await supabase.from("billing_customers").insert({
    id: userId,
    stripe_customer_id: customer.id,
  });

  if (error) {
    throw new Error(error.message);
  }

  return customer.id;
}
