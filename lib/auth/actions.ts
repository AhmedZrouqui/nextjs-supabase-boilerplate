"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import type { Provider } from "@supabase/supabase-js";

import { logEvent } from "@/lib/audit/log-event";
import {
  getBillingStateForUser,
  isActiveSubscription,
} from "@/lib/billing/subscription";
import { sendWelcomeEmail } from "@/lib/email/welcome";
import { notificationUrl } from "@/lib/notifications/redirect";
import { deleteFile } from "@/lib/storage/delete-file";
import { uploadFile } from "@/lib/storage/upload-file";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

const MAX_AVATAR_SIZE = 2 * 1024 * 1024;
const AVATAR_TYPES = ["image/jpeg", "image/png", "image/webp"];

function getAvatarExtension(type: string) {
  if (type === "image/png") {
    return "png";
  }

  if (type === "image/webp") {
    return "webp";
  }

  return "jpg";
}

function getString(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function authError(path: string, message: string): never {
  redirect(notificationUrl(path, { error: message }));
}

function getAuthOrigin(headerStore: Headers) {
  return (
    headerStore.get("origin") ??
    process.env.NEXT_PUBLIC_SITE_URL ??
    "http://localhost:3000"
  );
}

function getOAuthProvider(formData: FormData): Provider {
  const provider = getString(formData, "provider");

  if (provider !== "google" && provider !== "github") {
    authError("/sign-in", "Unsupported OAuth provider.");
  }

  return provider;
}

async function verifyCurrentPassword({
  email,
  password,
  redirectPath,
  supabase,
}: {
  email: string | undefined;
  password: string;
  redirectPath: string;
  supabase: Awaited<ReturnType<typeof createClient>>;
}) {
  if (!email) {
    authError(redirectPath, "This action requires an email/password account.");
  }

  if (!password) {
    authError(redirectPath, "Current password is required.");
  }

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    authError(redirectPath, "Current password is incorrect.");
  }
}

export async function signInAction(formData: FormData) {
  const email = getString(formData, "email");
  const password = getString(formData, "password");

  if (!email || !password) {
    authError("/sign-in", "Email and password are required.");
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    authError("/sign-in", error.message);
  }

  revalidatePath("/", "layout");
  redirect("/dashboard");
}

export async function signUpAction(formData: FormData) {
  const email = getString(formData, "email");
  const password = getString(formData, "password");
  const fullName = getString(formData, "full_name");

  if (!email || !password) {
    authError("/sign-up", "Email and password are required.");
  }

  if (password.length < 8) {
    authError("/sign-up", "Password must be at least 8 characters.");
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName || null,
      },
    },
  });

  if (error) {
    authError("/sign-up", error.message);
  }

  if (!data.user) {
    authError("/sign-up", "Unable to create an account.");
  }

  if (!data.session) {
    redirect(
      `/sign-in?message=${encodeURIComponent("Check your email to confirm your account, then sign in.")}`,
    );
  }

  await supabase.from("profiles").upsert({
    id: data.user.id,
    email: data.user.email ?? email,
    full_name: fullName || null,
  });

  revalidatePath("/", "layout");
  redirect("/onboarding");
}

export async function signOutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();

  revalidatePath("/", "layout");
  redirect("/sign-in");
}

export async function signInWithOAuthAction(formData: FormData) {
  const provider = getOAuthProvider(formData);
  const supabase = await createClient();
  const headerStore = await headers();
  const origin = getAuthOrigin(headerStore);
  const next = getString(formData, "next") || "/dashboard";

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo: `${origin}/auth/callback?next=${encodeURIComponent(next)}`,
    },
  });

  if (error) {
    authError("/sign-in", error.message);
  }

  if (!data.url) {
    authError("/sign-in", "Unable to start OAuth sign in.");
  }

  redirect(data.url);
}

export async function completeOnboardingAction(formData: FormData) {
  const fullName = getString(formData, "full_name");

  if (!fullName) {
    redirect(`/onboarding?error=${encodeURIComponent("Full name is required.")}`);
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/sign-in");
  }

  const { error } = await supabase.from("profiles").upsert({
    id: user.id,
    email: user.email ?? "",
    full_name: fullName,
    onboarding_completed: true,
  });

  if (error) {
    redirect(`/onboarding?error=${encodeURIComponent(error.message)}`);
  }

  if (user.email) {
    const headerStore = await headers();
    const origin = headerStore.get("origin") ?? "http://localhost:3000";

    await sendWelcomeEmail({
      to: user.email,
      name: fullName,
      origin,
      userId: user.id,
    });
  }

  revalidatePath("/", "layout");
  redirect("/dashboard");
}

export async function updateProfileAction(formData: FormData) {
  const fullName = getString(formData, "full_name");
  const avatar = formData.get("avatar");

  if (!fullName) {
    redirect(
      `/settings/profile?error=${encodeURIComponent("Full name is required.")}`,
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/sign-in");
  }

  let avatarUrl: string | undefined;

  if (avatar instanceof File && avatar.size > 0) {
    if (avatar.size > MAX_AVATAR_SIZE) {
      redirect(
        `/settings/profile?error=${encodeURIComponent("Avatar must be 2MB or smaller.")}`,
      );
    }

    if (!AVATAR_TYPES.includes(avatar.type)) {
      redirect(
        `/settings/profile?error=${encodeURIComponent("Avatar must be a JPG, PNG, or WebP image.")}`,
      );
    }

    const extension = getAvatarExtension(avatar.type);
    const path = `${user.id}/avatar.${extension}`;
    try {
      const result = await uploadFile({
        allowedMimeTypes: AVATAR_TYPES,
        bucket: "avatars",
        client: supabase,
        file: avatar,
        maxSizeBytes: MAX_AVATAR_SIZE,
        path,
        upsert: true,
        visibility: "public",
      });

      if (!result.publicUrl) {
        throw new Error("Avatar upload did not return a public URL.");
      }

      avatarUrl = `${result.publicUrl}?v=${Date.now()}`;
    } catch (error) {
      const message = error instanceof Error ? error.message : "Avatar upload failed.";
      redirect(
        `/settings/profile?error=${encodeURIComponent(message)}`,
      );
    }
  }

  const profileUpdates = {
    full_name: fullName,
    ...(avatarUrl ? { avatar_url: avatarUrl } : {}),
  };

  const { error } = await supabase
    .from("profiles")
    .update(profileUpdates)
    .eq("id", user.id);

  if (error) {
    redirect(`/settings/profile?error=${encodeURIComponent(error.message)}`);
  }

  await supabase.auth.updateUser({
    data: {
      full_name: fullName,
      ...(avatarUrl ? { avatar_url: avatarUrl } : {}),
    },
  });

  await logEvent({
    action: "profile.updated",
    client: supabase,
    entityId: user.id,
    entityType: "profile",
    metadata: {
      avatar_updated: Boolean(avatarUrl),
    },
    userId: user.id,
  });

  revalidatePath("/", "layout");
  redirect(
    `/settings/profile?message=${encodeURIComponent("Profile updated.")}`,
  );
}

export async function updatePasswordAction(formData: FormData) {
  const currentPassword = getString(formData, "current_password");
  const password = getString(formData, "password");
  const confirmPassword = getString(formData, "confirm_password");

  if (!currentPassword) {
    redirect(
      `/settings/profile?error=${encodeURIComponent("Current password is required.")}`,
    );
  }

  if (password.length < 8) {
    redirect(
      `/settings/profile?error=${encodeURIComponent("Password must be at least 8 characters.")}`,
    );
  }

  if (password !== confirmPassword) {
    redirect(
      `/settings/profile?error=${encodeURIComponent("Passwords do not match.")}`,
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/sign-in");
  }

  await verifyCurrentPassword({
    email: user.email,
    password: currentPassword,
    redirectPath: "/settings/profile",
    supabase,
  });

  const { error } = await supabase.auth.updateUser({ password });

  if (error) {
    redirect(`/settings/profile?error=${encodeURIComponent(error.message)}`);
  }

  await logEvent({
    action: "password.updated",
    client: supabase,
    entityId: user.id,
    entityType: "user",
    userId: user.id,
  });

  redirect(
    `/settings/profile?message=${encodeURIComponent("Password updated.")}`,
  );
}

export async function signOutOtherSessionsAction(formData: FormData) {
  const currentPassword = getString(formData, "current_password");
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/sign-in");
  }

  await verifyCurrentPassword({
    email: user.email,
    password: currentPassword,
    redirectPath: "/settings/sessions",
    supabase,
  });

  const { error } = await supabase.auth.signOut({ scope: "others" });

  if (error) {
    authError("/settings/sessions", error.message);
  }

  await logEvent({
    action: "sessions.signed_out_others",
    client: supabase,
    entityId: user.id,
    entityType: "session",
    userId: user.id,
  });

  redirect(
    `/settings/sessions?message=${encodeURIComponent("Other sessions signed out.")}`,
  );
}

export async function signOutAllSessionsAction(formData: FormData) {
  const currentPassword = getString(formData, "current_password");
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/sign-in");
  }

  await verifyCurrentPassword({
    email: user.email,
    password: currentPassword,
    redirectPath: "/settings/sessions",
    supabase,
  });

  await logEvent({
    action: "sessions.signed_out_all",
    client: supabase,
    entityId: user.id,
    entityType: "session",
    userId: user.id,
  });

  const { error } = await supabase.auth.signOut({ scope: "global" });

  if (error) {
    authError("/settings/sessions", error.message);
  }

  redirect(
    `/sign-in?message=${encodeURIComponent("All sessions were signed out.")}`,
  );
}

export async function deleteAccountAction(formData: FormData) {
  const currentPassword = getString(formData, "current_password");
  const confirmation = getString(formData, "confirmation");
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/sign-in");
  }

  if (confirmation !== "DELETE") {
    authError("/settings/profile", "Type DELETE to confirm account deletion.");
  }

  await verifyCurrentPassword({
    email: user.email,
    password: currentPassword,
    redirectPath: "/settings/profile",
    supabase,
  });

  const { subscription } = await getBillingStateForUser(supabase, user.id);

  if (isActiveSubscription(subscription)) {
    authError(
      "/settings/profile",
      "Cancel the active subscription in Billing before deleting this account.",
    );
  }

  await logEvent({
    action: "account.deleted",
    client: supabase,
    entityId: user.id,
    entityType: "user",
    userId: user.id,
  });

  let admin: ReturnType<typeof createAdminClient>;

  try {
    admin = createAdminClient();
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to delete account.";
    authError("/settings/profile", message);
  }

  const { data: avatarObjects } = await admin.storage
    .from("avatars")
    .list(user.id);

  if (avatarObjects?.length) {
    try {
      await deleteFile({
        bucket: "avatars",
        client: admin,
        paths: avatarObjects.map((object) => `${user.id}/${object.name}`),
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unable to delete avatar files.";
      authError("/settings/profile", message);
    }
  }

  const { error } = await admin.auth.admin.deleteUser(user.id);

  if (error) {
    authError("/settings/profile", error.message);
  }

  await supabase.auth.signOut({ scope: "global" });
  revalidatePath("/", "layout");
  redirect(`/sign-in?message=${encodeURIComponent("Account deleted.")}`);
}
