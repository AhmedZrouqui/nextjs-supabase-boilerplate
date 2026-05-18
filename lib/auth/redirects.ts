import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";
import type { Profile } from "@/lib/supabase/database.types";

export async function getUserAndProfile() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { supabase, user: null, profile: null };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  if (profile) {
    return { supabase, user, profile };
  }

  const { data: createdProfile } = await supabase
    .from("profiles")
    .insert({
      avatar_url: typeof user.user_metadata?.avatar_url === "string"
        ? user.user_metadata.avatar_url
        : null,
      id: user.id,
      email: user.email ?? "",
      full_name:
        typeof user.user_metadata?.full_name === "string"
          ? user.user_metadata.full_name
          : null,
    })
    .select("*")
    .single();

  return { supabase, user, profile: createdProfile };
}

export async function requireUser() {
  const { supabase, user, profile } = await getUserAndProfile();

  if (!user) {
    redirect("/sign-in");
  }

  return { supabase, user, profile: profile as Profile | null };
}

export function redirectByOnboarding(profile: Profile | null) {
  if (!profile?.onboarding_completed) {
    redirect("/onboarding");
  }

  redirect("/dashboard");
}
