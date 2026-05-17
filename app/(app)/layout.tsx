import type { ReactNode } from "react";

import { requireUser } from "@/lib/auth/redirects";

export default async function ProtectedLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requireUser();

  return children;
}
