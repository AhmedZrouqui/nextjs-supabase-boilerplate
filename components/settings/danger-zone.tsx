"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTransition } from "react";
import { useForm } from "react-hook-form";

import { PasswordInput } from "@/components/forms/password-input";
import { toFormData } from "@/lib/forms/form-data";
import {
  destructiveAccountActionSchema,
  type DestructiveAccountActionFormValues,
} from "@/lib/validation/profile";

type DangerZoneProps = {
  deleteAccount: (formData: FormData) => Promise<void>;
};

export function DangerZone({ deleteAccount }: DangerZoneProps) {
  const [isPending, startTransition] = useTransition();
  const {
    formState: { errors },
    handleSubmit,
    register,
  } = useForm<DestructiveAccountActionFormValues>({
    resolver: zodResolver(destructiveAccountActionSchema),
    defaultValues: {
      current_password: "",
      confirmation: "" as DestructiveAccountActionFormValues["confirmation"],
    },
  });

  function onSubmit(values: DestructiveAccountActionFormValues) {
    startTransition(() => {
      void deleteAccount(toFormData(values));
    });
  }

  return (
    <>
      <section className="mt-6 rounded-lg border border-zinc-200 bg-white p-5">
        <h2 className="text-base font-semibold text-zinc-950">Account data</h2>
        <p className="mt-1 text-sm leading-6 text-zinc-600">
          Download a JSON export with your profile, billing customer, and
          subscription records.
        </p>
        <a
          className="mt-5 inline-flex rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-50"
          href="/api/account/export"
        >
          Export account data
        </a>
      </section>

      <section className="mt-6 rounded-lg border border-red-200 bg-red-50 p-5">
        <h2 className="text-base font-semibold text-red-950">Danger zone</h2>
        <p className="mt-1 text-sm leading-6 text-red-800">
          Delete the current account and its local profile data. Active
          subscriptions must be cancelled from Billing before account deletion.
        </p>
        <form className="mt-5 space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label
              className="text-sm font-medium text-red-950"
              htmlFor="delete_current_password"
            >
              Current password
            </label>
            <PasswordInput
              autoComplete="current-password"
              className="mt-1 h-10 w-full rounded-md border border-red-200 bg-white px-3 text-sm outline-none focus:border-red-700"
              id="delete_current_password"
              {...register("current_password")}
            />
            {errors.current_password ? (
              <p className="mt-1 text-sm text-red-700">
                {errors.current_password.message}
              </p>
            ) : null}
          </div>

          <div>
            <label
              className="text-sm font-medium text-red-950"
              htmlFor="confirmation"
            >
              Type DELETE to confirm
            </label>
            <input
              autoComplete="off"
              className="mt-1 h-10 w-full rounded-md border border-red-200 bg-white px-3 text-sm outline-none focus:border-red-700"
              id="confirmation"
              type="text"
              {...register("confirmation")}
            />
            {errors.confirmation ? (
              <p className="mt-1 text-sm text-red-700">
                {errors.confirmation.message}
              </p>
            ) : null}
          </div>

          <button
            className="rounded-md bg-red-700 px-4 py-2 text-sm font-medium text-white hover:bg-red-800 disabled:bg-red-300"
            disabled={isPending}
            type="submit"
          >
            {isPending ? "Deleting..." : "Delete account"}
          </button>
        </form>
      </section>
    </>
  );
}
