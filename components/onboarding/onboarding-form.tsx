"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTransition } from "react";
import { useForm } from "react-hook-form";

import { toFormData } from "@/lib/forms/form-data";
import {
  onboardingSchema,
  type OnboardingFormValues,
} from "@/lib/validation/profile";

type OnboardingFormProps = {
  action: (formData: FormData) => Promise<void>;
  defaultFullName?: string | null;
};

export function OnboardingForm({
  action,
  defaultFullName,
}: OnboardingFormProps) {
  const [isPending, startTransition] = useTransition();
  const {
    formState: { errors },
    handleSubmit,
    register,
  } = useForm<OnboardingFormValues>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: {
      full_name: defaultFullName ?? "",
    },
  });

  function onSubmit(values: OnboardingFormValues) {
    startTransition(() => {
      void action(toFormData(values));
    });
  }

  return (
    <form className="mt-6 space-y-4" onSubmit={handleSubmit(onSubmit)}>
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

      <button
        className="h-10 w-full rounded-md bg-zinc-950 px-4 text-sm font-medium text-white transition hover:bg-zinc-800 disabled:bg-zinc-400"
        disabled={isPending}
        type="submit"
      >
        {isPending ? "Saving..." : "Continue"}
      </button>
    </form>
  );
}
