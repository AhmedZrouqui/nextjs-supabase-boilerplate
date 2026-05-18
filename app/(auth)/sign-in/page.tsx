import { AuthForm } from "@/components/auth/auth-form";
import { signInAction, signInWithOAuthAction } from "@/lib/auth/actions";

type SignInPageProps = {
  searchParams: Promise<{
    error?: string;
    message?: string;
  }>;
};

export default async function SignInPage({ searchParams }: SignInPageProps) {
  const params = await searchParams;

  return (
    <AuthForm
      action={signInAction}
      error={params.error}
      message={params.message}
      mode="sign-in"
      oauthAction={signInWithOAuthAction}
    />
  );
}
