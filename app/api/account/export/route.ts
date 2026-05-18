import { NextResponse } from "next/server";

import { logEvent } from "@/lib/audit/log-event";
import { createClient } from "@/lib/supabase/server";

function filenameDate() {
  return new Date().toISOString().slice(0, 10);
}

function safeProfile(profile: {
  avatar_url: string | null;
  created_at: string;
  email: string | null;
  full_name: string | null;
  onboarding_completed: boolean;
  updated_at: string;
} | null) {
  if (!profile) {
    return null;
  }

  return {
    avatar_url: profile.avatar_url,
    created_at: profile.created_at,
    email: profile.email,
    full_name: profile.full_name,
    onboarding_completed: profile.onboarding_completed,
    updated_at: profile.updated_at,
  };
}

function safeSubscription(subscription: {
  cancel_at_period_end: boolean | null;
  current_period_end: string | null;
  current_period_start: string | null;
  status: string;
}) {
  return {
    cancel_at_period_end: subscription.cancel_at_period_end,
    current_period_end: subscription.current_period_end,
    current_period_start: subscription.current_period_start,
    status: subscription.status,
  };
}

export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [
    { data: profile },
    { data: subscriptions },
  ] = await Promise.all([
    supabase
      .from("profiles")
      .select(
        "avatar_url, created_at, email, full_name, onboarding_completed, updated_at",
      )
      .eq("id", user.id)
      .maybeSingle(),
    supabase
      .from("subscriptions")
      .select(
        "cancel_at_period_end, current_period_end, current_period_start, status",
      )
      .eq("user_id", user.id)
      .order("created_at", { ascending: false }),
  ]);

  const exportData = {
    exported_at: new Date().toISOString(),
    account: {
      created_at: user.created_at,
      email: user.email,
      last_sign_in_at: user.last_sign_in_at,
    },
    billing: {
      subscriptions: subscriptions?.map(safeSubscription) ?? [],
    },
    profile: safeProfile(profile),
  };

  await logEvent({
    action: "account.exported",
    client: supabase,
    entityId: user.id,
    entityType: "user",
    userId: user.id,
  });

  return new Response(JSON.stringify(exportData, null, 2), {
    headers: {
      "content-disposition": `attachment; filename="account-export-${filenameDate()}.json"`,
      "content-type": "application/json; charset=utf-8",
    },
  });
}
