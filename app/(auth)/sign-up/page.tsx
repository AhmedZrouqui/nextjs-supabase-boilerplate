import { AuthForm } from "@/components/auth/auth-form";
import { signInWithOAuthAction, signUpAction } from "@/lib/auth/actions";

type SignUpPageProps = {
  searchParams: Promise<{
    error?: string;
  }>;
};

export default async function SignUpPage({ searchParams }: SignUpPageProps) {
  const params = await searchParams;

  return (
    <AuthForm
      action={signUpAction}
      error={params.error}
      mode="sign-up"
      oauthAction={signInWithOAuthAction}
    />
  );
}
