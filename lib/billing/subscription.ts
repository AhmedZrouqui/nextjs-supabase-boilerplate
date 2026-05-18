import { redirect } from "next/navigation";

import { syncLatestStripeSubscriptionForUser } from "@/lib/stripe/subscription-sync";
import { createClient } from "@/lib/supabase/server";
import type { Subscription } from "@/lib/supabase/database.types";

export const ACTIVE_SUBSCRIPTION_STATUSES = ["active", "trialing"] as const;

export function isActiveSubscription(
  subscription: Pick<Subscription, "status"> | null | undefined,
) {
  return subscription
    ? ACTIVE_SUBSCRIPTION_STATUSES.includes(
        subscription.status as (typeof ACTIVE_SUBSCRIPTION_STATUSES)[number],
      )
    : false;
}

type ServerSupabaseClient = Awaited<ReturnType<typeof createClient>>;

export async function getBillingStateForUser(
  supabase: ServerSupabaseClient,
  userId: string,
) {
  const { data: subscription } = await supabase
    .from("subscriptions")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  const { data: billingCustomer } = await supabase
    .from("billing_customers")
    .select("stripe_customer_id")
    .eq("id", userId)
    .maybeSingle();

  if (
    !isActiveSubscription(subscription) &&
    billingCustomer?.stripe_customer_id
  ) {
    try {
      const syncedSubscription = await syncLatestStripeSubscriptionForUser({
        stripeCustomerId: billingCustomer.stripe_customer_id,
        userId,
      });

      if (syncedSubscription) {
        return {
          billingCustomer,
          subscription: syncedSubscription,
        };
      }
    } catch (error) {
      console.error("Failed to sync subscription from Stripe", error);
    }
  }

  return {
    billingCustomer,
    subscription,
  };
}

export async function getCurrentSubscription() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      user: null,
      subscription: null,
    };
  }

  const { subscription } = await getBillingStateForUser(supabase, user.id);

  return {
    user,
    subscription,
  };
}

export async function requireActiveSubscription() {
  const { user, subscription } = await getCurrentSubscription();

  if (!user) {
    redirect("/sign-in");
  }

  if (!isActiveSubscription(subscription)) {
    redirect("/upgrade");
  }

  return {
    user,
    subscription,
  };
}
