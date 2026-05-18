import type { Subscription } from "@/lib/supabase/database.types";
import { isActiveSubscription } from "@/lib/billing/subscription";

export type PlanName = "free" | "pro";

export type FeatureKey = "ai_exports" | "projects" | "team_members";

type PlanLimits = {
  maxProjects: number;
  maxTeamMembers: number;
};

const FEATURE_ACCESS: Record<PlanName, Record<FeatureKey, boolean>> = {
  free: {
    ai_exports: false,
    projects: true,
    team_members: false,
  },
  pro: {
    ai_exports: true,
    projects: true,
    team_members: true,
  },
};

const PLAN_LIMITS: Record<PlanName, PlanLimits> = {
  free: {
    maxProjects: 3,
    maxTeamMembers: 1,
  },
  pro: {
    maxProjects: 25,
    maxTeamMembers: 5,
  },
};

export function getPlanName(
  subscription: Pick<Subscription, "status"> | null | undefined,
): PlanName {
  return isActiveSubscription(subscription) ? "pro" : "free";
}

export function canUseFeature(
  subscription: Pick<Subscription, "status"> | null | undefined,
  feature: FeatureKey,
) {
  return FEATURE_ACCESS[getPlanName(subscription)][feature];
}

export function getPlanLimits(
  subscription: Pick<Subscription, "status"> | null | undefined,
) {
  return PLAN_LIMITS[getPlanName(subscription)];
}

export function getPlanLabel(
  subscription: Pick<Subscription, "status"> | null | undefined,
) {
  return getPlanName(subscription) === "pro" ? "Pro" : "Free";
}

