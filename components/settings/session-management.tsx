"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTransition } from "react";
import { useForm } from "react-hook-form";

import { PasswordInput } from "@/components/forms/password-input";
import { toFormData } from "@/lib/forms/form-data";
import {
  sessionActionSchema,
  type SessionActionFormValues,
} from "@/lib/validation/profile";

type SessionManagementProps = {
  actions: {
    signOutAllSessions: (formData: FormData) => Promise<void>;
    signOutOtherSessions: (formData: FormData) => Promise<void>;
  };
  currentSession: {
    authMethod: string;
    expiresAt: string;
    lastSignInAt: string;
    providers: string[];
  };
};

function ReauthSessionForm({
  action,
  buttonText,
  description,
  pendingText,
  tone = "neutral",
}: {
  action: (formData: FormData) => Promise<void>;
  buttonText: string;
  description: string;
  pendingText: string;
  tone?: "neutral" | "danger";
}) {
  const [isPending, startTransition] = useTransition();
  const {
    formState: { errors },
    handleSubmit,
    register,
    reset,
  } = useForm<SessionActionFormValues>({
    resolver: zodResolver(sessionActionSchema),
    defaultValues: {
      current_password: "",
    },
  });

  function onSubmit(values: SessionActionFormValues) {
    startTransition(() => {
      void action(toFormData(values));
      reset();
    });
  }

  const buttonClass =
    tone === "danger"
      ? "rounded-md bg-red-700 px-4 py-2 text-sm font-medium text-white hover:bg-red-800 disabled:bg-red-300"
      : "rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-50 disabled:text-zinc-400";

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <p className="text-sm leading-6 text-zinc-600">{description}</p>
      <div>
        <label
          className="text-sm font-medium text-zinc-800"
          htmlFor={`${buttonText.replaceAll(" ", "_")}_password`}
        >
          Current password
        </label>
        <PasswordInput
          autoComplete="current-password"
          className="mt-1 h-10 w-full rounded-md border border-zinc-300 px-3 text-sm outline-none focus:border-zinc-950"
          id={`${buttonText.replaceAll(" ", "_")}_password`}
          {...register("current_password")}
        />
        {errors.current_password ? (
          <p className="mt-1 text-sm text-red-600">
            {errors.current_password.message}
          </p>
        ) : null}
      </div>
      <button className={buttonClass} disabled={isPending} type="submit">
        {isPending ? pendingText : buttonText}
      </button>
    </form>
  );
}

export function SessionManagement({
  actions,
  currentSession,
}: SessionManagementProps) {
  return (
    <div className="space-y-6">
      <section className="rounded-lg border border-zinc-200 bg-white p-5">
        <h2 className="text-base font-semibold text-zinc-950">
          Current session
        </h2>
        <dl className="mt-5 grid gap-4 border-t border-zinc-200 pt-5 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-medium uppercase text-zinc-500">
              Auth method
            </dt>
            <dd className="mt-1 text-sm text-zinc-950">
              {currentSession.authMethod}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase text-zinc-500">
              Providers
            </dt>
            <dd className="mt-1 text-sm text-zinc-950">
              {currentSession.providers.join(", ") || "Email"}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase text-zinc-500">
              Session expires
            </dt>
            <dd className="mt-1 text-sm text-zinc-950">
              {currentSession.expiresAt}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase text-zinc-500">
              Last sign in
            </dt>
            <dd className="mt-1 text-sm text-zinc-950">
              {currentSession.lastSignInAt}
            </dd>
          </div>
        </dl>
      </section>

      <section className="rounded-lg border border-zinc-200 bg-white p-5">
        <h2 className="text-base font-semibold text-zinc-950">
          Other devices
        </h2>
        <div className="mt-5 border-t border-zinc-200 pt-5">
          <ReauthSessionForm
            action={actions.signOutOtherSessions}
            buttonText="Sign out other devices"
            description="Invalidate other active Supabase sessions while keeping this browser signed in."
            pendingText="Signing out..."
          />
        </div>
      </section>

      <section className="rounded-lg border border-red-200 bg-red-50 p-5">
        <h2 className="text-base font-semibold text-red-950">
          All sessions
        </h2>
        <div className="mt-5 border-t border-red-200 pt-5">
          <ReauthSessionForm
            action={actions.signOutAllSessions}
            buttonText="Sign out everywhere"
            description="Invalidate every active session for this account, including this browser."
            pendingText="Signing out..."
            tone="danger"
          />
        </div>
      </section>
    </div>
  );
}
