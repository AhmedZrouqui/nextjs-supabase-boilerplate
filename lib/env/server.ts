import { publicEnv } from "@/lib/env/public";

export const env = {
  ...publicEnv,
  STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY,
  RESEND_API_KEY: process.env.RESEND_API_KEY,
};
