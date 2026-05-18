"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { sendWelcomeEmail } from "@/lib/email/welcome";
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
  redirect(`${path}?error=${encodeURIComponent(message)}`);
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
    const { error: uploadError } = await supabase.storage
      .from("avatars")
      .upload(path, avatar, {
        contentType: avatar.type,
        upsert: true,
      });

    if (uploadError) {
      redirect(
        `/settings/profile?error=${encodeURIComponent(uploadError.message)}`,
      );
    }

    const { data } = supabase.storage.from("avatars").getPublicUrl(path);
    avatarUrl = `${data.publicUrl}?v=${Date.now()}`;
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

  if (!user.email) {
    redirect(
      `/settings/profile?error=${encodeURIComponent("Password updates require an email/password account.")}`,
    );
  }

  const { error: verificationError } = await supabase.auth.signInWithPassword({
    email: user.email,
    password: currentPassword,
  });

  if (verificationError) {
    redirect(
      `/settings/profile?error=${encodeURIComponent("Current password is incorrect.")}`,
    );
  }

  const { error } = await supabase.auth.updateUser({ password });

  if (error) {
    redirect(`/settings/profile?error=${encodeURIComponent(error.message)}`);
  }

  redirect(
    `/settings/profile?message=${encodeURIComponent("Password updated.")}`,
  );
}
