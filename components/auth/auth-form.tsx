import Link from "next/link";

type AuthFormProps = {
  mode: "sign-in" | "sign-up";
  action: (formData: FormData) => Promise<void>;
  error?: string;
  message?: string;
};

export function AuthForm({ mode, action, error, message }: AuthFormProps) {
  const isSignUp = mode === "sign-up";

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
        <p className="mb-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      ) : null}
      {message ? (
        <p className="mb-4 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
          {message}
        </p>
      ) : null}

      <form action={action} className="space-y-4">
        {isSignUp ? (
          <div>
            <label className="text-sm font-medium text-zinc-800" htmlFor="full_name">
              Full name
            </label>
            <input
              className="mt-1 h-10 w-full rounded-md border border-zinc-300 px-3 text-sm outline-none focus:border-zinc-950"
              id="full_name"
              name="full_name"
              type="text"
              autoComplete="name"
            />
          </div>
        ) : null}

        <div>
          <label className="text-sm font-medium text-zinc-800" htmlFor="email">
            Email
          </label>
          <input
            className="mt-1 h-10 w-full rounded-md border border-zinc-300 px-3 text-sm outline-none focus:border-zinc-950"
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
          />
        </div>

        <div>
          <label className="text-sm font-medium text-zinc-800" htmlFor="password">
            Password
          </label>
          <input
            className="mt-1 h-10 w-full rounded-md border border-zinc-300 px-3 text-sm outline-none focus:border-zinc-950"
            id="password"
            name="password"
            type="password"
            autoComplete={isSignUp ? "new-password" : "current-password"}
            minLength={8}
            required
          />
        </div>

        <button
          className="h-10 w-full rounded-md bg-zinc-950 px-4 text-sm font-medium text-white transition hover:bg-zinc-800"
          type="submit"
        >
          {isSignUp ? "Sign up" : "Sign in"}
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
