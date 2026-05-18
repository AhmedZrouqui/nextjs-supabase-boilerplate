"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useTransition } from "react";
import { useForm } from "react-hook-form";

import { PasswordInput } from "@/components/forms/password-input";
import { SubmitButton } from "@/components/forms/submit-button";
import { Alert } from "@/components/notifications/alert";
import { toFormData } from "@/lib/forms/form-data";
import {
  signInSchema,
  signUpSchema,
  type SignInFormValues,
  type SignUpFormValues,
} from "@/lib/validation/auth";

type AuthFormProps = {
  mode: "sign-in" | "sign-up";
  action: (formData: FormData) => Promise<void>;
  oauthAction: (formData: FormData) => Promise<void>;
  error?: string;
  message?: string;
};

type AuthFormValues = SignInFormValues & Partial<Pick<SignUpFormValues, "full_name">>;

export function AuthForm({
  mode,
  action,
  error,
  message,
  oauthAction,
}: AuthFormProps) {
  const isSignUp = mode === "sign-up";
  const [isPending, startTransition] = useTransition();
  const {
    formState: { errors },
    handleSubmit,
    register,
  } = useForm<AuthFormValues>({
    resolver: zodResolver(isSignUp ? signUpSchema : signInSchema),
    defaultValues: {
      full_name: "",
      email: "",
      password: "",
    },
  });

  function onSubmit(values: AuthFormValues) {
    startTransition(() => {
      void action(
        toFormData({
          full_name: values.full_name,
          email: values.email,
          password: values.password,
        }),
      );
    });
  }

  return (
    <div className="w-full max-w-sm">
      <div className="mb-8">
        <p className="text-sm font-medium text-zinc-500">
          Nextjs - Stripe - Supabase
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-zinc-950">
          {isSignUp ? "Create your account" : "Sign in to your workspace"}
        </h1>
      </div>

      {error ? (
        <Alert className="mb-4" variant="error">
          {error}
        </Alert>
      ) : null}
      {message ? (
        <Alert className="mb-4" variant="success">
          {message}
        </Alert>
      ) : null}

      <div className="grid gap-3">
        {(["google", "github"] as const).map((provider) => (
          <form action={oauthAction} key={provider}>
            <input name="provider" type="hidden" value={provider} />
            <input name="next" type="hidden" value="/dashboard" />
            <SubmitButton
              className="flex h-10 w-full items-center justify-center gap-2 rounded-md border border-zinc-300 bg-white px-4 text-sm font-medium capitalize text-zinc-800 transition hover:bg-zinc-50"
              pendingText={`Connecting ${provider}...`}
            >
              {isSignUp ? "Sign up" : "Sign in"} with {provider}
            </SubmitButton>
          </form>
        ))}
      </div>

      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-zinc-200" />
        <span className="text-xs font-medium uppercase text-zinc-500">
          or continue with email
        </span>
        <div className="h-px flex-1 bg-zinc-200" />
      </div>

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        {isSignUp ? (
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
        ) : null}

        <div>
          <label className="text-sm font-medium text-zinc-800" htmlFor="email">
            Email
          </label>
          <input
            className="mt-1 h-10 w-full rounded-md border border-zinc-300 px-3 text-sm outline-none focus:border-zinc-950"
            id="email"
            type="email"
            autoComplete="email"
            {...register("email")}
          />
          {errors.email ? (
            <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
          ) : null}
        </div>

        <div>
          <label className="text-sm font-medium text-zinc-800" htmlFor="password">
            Password
          </label>
          <PasswordInput
            className="mt-1 h-10 w-full rounded-md border border-zinc-300 px-3 text-sm outline-none focus:border-zinc-950"
            id="password"
            autoComplete={isSignUp ? "new-password" : "current-password"}
            {...register("password")}
          />
          {errors.password ? (
            <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>
          ) : null}
        </div>

        <button
          className="h-10 w-full rounded-md bg-zinc-950 px-4 text-sm font-medium text-white transition hover:bg-zinc-800"
          disabled={isPending}
          type="submit"
        >
          {isPending ? "Submitting..." : isSignUp ? "Sign up" : "Sign in"}
        </button>
      </form>

      <p className="mt-6 text-sm text-zinc-600">
        {isSignUp ? "Already have an account?" : "Need an account?"}{" "}
        <Link
          className="font-medium text-zinc-950 underline-offset-4 hover:underline"
          href={isSignUp ? "/sign-in" : "/sign-up"}
        >
          {isSignUp ? "Sign in" : "Sign up"}
        </Link>
      </p>
    </div>
  );
}
