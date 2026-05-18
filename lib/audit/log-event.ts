import type { SupabaseClient } from "@supabase/supabase-js";

import { createClient } from "@/lib/supabase/server";
import type { Database, Json } from "@/lib/supabase/database.types";

type AuditClient = Pick<SupabaseClient<Database>, "from">;

export type LogEventInput = {
  action: string;
  client?: AuditClient;
  entityId?: string | null;
  entityType: string;
  metadata?: Json;
  userId: string;
};

export async function logEvent({
  action,
  client,
  entityId = null,
  entityType,
  metadata = {},
  userId,
}: LogEventInput) {
  const supabase = client ?? (await createClient());
  const { error } = await supabase.from("audit_logs").insert({
    action,
    entity_id: entityId,
    entity_type: entityType,
    metadata,
    user_id: userId,
  });

  if (error) {
    console.error("Failed to write audit log", {
      action,
      entityType,
      error: error.message,
    });

    return {
      error: error.message,
      ok: false,
    };
  }

  return {
    error: null,
    ok: true,
  };
}
