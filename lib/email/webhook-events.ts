import type { WebhookEventPayload } from "resend";

import { createAdminClient } from "@/lib/supabase/admin";
import type { Json } from "@/lib/supabase/database.types";

export async function prepareEmailWebhookEvent({
  event,
  id,
}: {
  event: WebhookEventPayload;
  id: string;
}) {
  const supabase = createAdminClient();
  const { data: existing, error: selectError } = await supabase
    .from("email_events")
    .select("processed_at")
    .eq("id", id)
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
    const { error: insertError } = await supabase.from("email_events").insert({
      id,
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

export async function markEmailWebhookEventProcessed(id: string) {
  const supabase = createAdminClient();
  const { error } = await supabase
    .from("email_events")
    .update({
      processed_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }
}
