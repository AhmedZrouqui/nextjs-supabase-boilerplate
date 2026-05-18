"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTransition } from "react";
import { useForm } from "react-hook-form";

import { PasswordInput } from "@/components/forms/password-input";
import { toFormData } from "@/lib/forms/form-data";
import {
  passwordSchema,
  profileSchema,
  type PasswordFormValues,
  type ProfileFormValues,
} from "@/lib/validation/profile";

type ProfileSettingsFormsProps = {
  actions: {
    updateProfile: (formData: FormData) => Promise<void>;
    updatePassword: (formData: FormData) => Promise<void>;
  };
  defaults: {
    fullName: string;
    avatarUrl: string;
  };
};

export function ProfileSettingsForms({
  actions,
  defaults,
}: ProfileSettingsFormsProps) {
  return (
    <>
      <ProfileForm action={actions.updateProfile} defaults={defaults} />
      <PasswordForm action={actions.updatePassword} />
    </>
  );
}

function ProfileForm({
  action,
  defaults,
}: {
  action: (formData: FormData) => Promise<void>;
  defaults: Pick<ProfileSettingsFormsProps["defaults"], "fullName" | "avatarUrl">;
}) {
  const [isPending, startTransition] = useTransition();
  const {
    formState: { errors },
    handleSubmit,
    register,
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      full_name: defaults.fullName,
    },
  });

  function onSubmit(values: ProfileFormValues) {
    const formData = toFormData({
      full_name: values.full_name,
    });
    const avatar =
      typeof FileList !== "undefined" && values.avatar instanceof FileList
        ? values.avatar.item(0)
        : null;

    if (avatar) {
      formData.set("avatar", avatar);
    }

    startTransition(() => {
      void action(formData);
    });
  }

  return (
    <section className="mt-8 rounded-lg border border-zinc-200 bg-white p-5">
      <h2 className="text-base font-semibold text-zinc-950">Profile</h2>
      <form className="mt-5 space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label className="text-sm font-medium text-zinc-800" htmlFor="full_name">
            Full name
          </label>
          <input
            className="mt-1 h-10 w-full rounded-md border border-zinc-300 px-3 text-sm outline-none focus:border-zinc-950"
            id="full_name"
            type="text"
            autoComplete="name"
            {...register("full_name")}
          />
          {errors.full_name ? (
            <p className="mt-1 text-sm text-red-600">{errors.full_name.message}</p>
          ) : null}
        </div>

        <div>
          <label className="text-sm font-medium text-zinc-800" htmlFor="avatar">
            Avatar
          </label>
          {defaults.avatarUrl ? (
            <div className="mt-2 flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt="Current avatar"
                className="h-12 w-12 rounded-full border border-zinc-200 object-cover"
                src={defaults.avatarUrl}
              />
              <p className="text-sm text-zinc-600">
                Upload a new image to replace the current avatar.
              </p>
            </div>
          ) : null}
          <input
            accept="image/jpeg,image/png,image/webp"
            className="mt-3 block w-full rounded-md border border-zinc-300 px-3 py-2 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-zinc-950 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-white"
            id="avatar"
            type="file"
            {...register("avatar")}
          />
          {errors.avatar ? (
            <p className="mt-1 text-sm text-red-600">{errors.avatar.message}</p>
          ) : null}
          <p className="mt-1 text-xs text-zinc-500">
            JPG, PNG, or WebP. Max 2MB.
          </p>
        </div>

        <button
          className="rounded-md bg-zinc-950 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 disabled:bg-zinc-400"
          disabled={isPending}
          type="submit"
        >
          {isPending ? "Saving..." : "Save profile"}
        </button>
      </form>
    </section>
  );
}

function PasswordForm({
  action,
}: {
  action: (formData: FormData) => Promise<void>;
}) {
  const [isPending, startTransition] = useTransition();
  const {
    formState: { errors },
    handleSubmit,
    register,
  } = useForm<PasswordFormValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: {
      current_password: "",
      password: "",
      confirm_password: "",
    },
  });

  function onSubmit(values: PasswordFormValues) {
    startTransition(() => {
      void action(toFormData(values));
    });
  }

  return (
    <section className="mt-6 rounded-lg border border-zinc-200 bg-white p-5">
      <h2 className="text-base font-semibold text-zinc-950">Password</h2>
      <p className="mt-1 text-sm text-zinc-600">
        Update the password for the currently signed-in account.
      </p>
      <form className="mt-5 space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label
            className="text-sm font-medium text-zinc-800"
            htmlFor="current_password"
          >
            Current password
          </label>
          <PasswordInput
            className="mt-1 h-10 w-full rounded-md border border-zinc-300 px-3 text-sm outline-none focus:border-zinc-950"
            id="current_password"
            autoComplete="current-password"
            {...register("current_password")}
          />
          {errors.current_password ? (
            <p className="mt-1 text-sm text-red-600">
              {errors.current_password.message}
            </p>
          ) : null}
        </div>
        <div>
          <label className="text-sm font-medium text-zinc-800" htmlFor="password">
            New password
          </label>
          <PasswordInput
            className="mt-1 h-10 w-full rounded-md border border-zinc-300 px-3 text-sm outline-none focus:border-zinc-950"
            id="password"
            autoComplete="new-password"
            {...register("password")}
          />
          {errors.password ? (
            <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>
          ) : null}
        </div>
        <div>
          <label
            className="text-sm font-medium text-zinc-800"
            htmlFor="confirm_password"
          >
            Confirm new password
          </label>
          <PasswordInput
            className="mt-1 h-10 w-full rounded-md border border-zinc-300 px-3 text-sm outline-none focus:border-zinc-950"
            id="confirm_password"
            autoComplete="new-password"
            {...register("confirm_password")}
          />
          {errors.confirm_password ? (
            <p className="mt-1 text-sm text-red-600">
              {errors.confirm_password.message}
            </p>
          ) : null}
        </div>
        <button
          className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-50 disabled:text-zinc-400"
          disabled={isPending}
          type="submit"
        >
          {isPending ? "Updating..." : "Update password"}
        </button>
      </form>
    </section>
  );
}
