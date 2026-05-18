"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";

import { useToast } from "@/components/notifications/toast-provider";

const toastTypes = ["error", "info", "success", "warning"] as const;

function getToastType(value: string | null) {
  return toastTypes.find((type) => type === value) ?? "info";
}

export function UrlToast() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { showToast } = useToast();

  useEffect(() => {
    const toast = searchParams.get("toast");

    if (!toast) {
      return;
    }

    showToast({
      message: toast,
      variant: getToastType(searchParams.get("toast_type")),
    });

    const nextParams = new URLSearchParams(searchParams.toString());
    nextParams.delete("toast");
    nextParams.delete("toast_type");

    const query = nextParams.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  }, [pathname, router, searchParams, showToast]);

  return null;
}
