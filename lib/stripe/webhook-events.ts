import type Stripe from "stripe";

import { createAdminClient } from "@/lib/supabase/admin";
import type { Json } from "@/lib/supabase/database.types";

export async function prepareStripeWebhookEvent(event: Stripe.Event) {
  const supabase = createAdminClient();
  const { data: existing, error: selectError } = await supabase
    .from("stripe_events")
    .select("processed_at")
    .eq("id", event.id)
    .maybeSingle();

  if (selectError) {
    throw new Error(selectError.message);
  }

  if (existing?.processed_at) {
    return {
      duplicate: true,
    };
  }

  if (!existing) {
    const { error: insertError } = await supabase.from("stripe_events").insert({
      id: event.id,
      payload: event as unknown as Json,
      type: event.type,
    });

    if (insertError) {
      throw new Error(insertError.message);
    }
  }

  return {
    duplicate: false,
  };
}

export async function markStripeWebhookEventProcessed(eventId: string) {
  const supabase = createAdminClient();
  const { error } = await supabase
    .from("stripe_events")
    .update({
      processed_at: new Date().toISOString(),
    })
    .eq("id", eventId);

  if (error) {
    throw new Error(error.message);
  }
}
