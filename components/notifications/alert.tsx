import type { ReactNode } from "react";

type AlertVariant = "error" | "info" | "success" | "warning";

type AlertProps = {
  children: ReactNode;
  className?: string;
  variant?: AlertVariant;
};

const variantClassName: Record<AlertVariant, string> = {
  error: "border-red-200 bg-red-50 text-red-700",
  info: "border-sky-200 bg-sky-50 text-sky-800",
  success: "border-emerald-200 bg-emerald-50 text-emerald-700",
  warning: "border-amber-200 bg-amber-50 text-amber-800",
};

export function Alert({
  children,
  className = "",
  variant = "info",
}: AlertProps) {
  return (
    <p
      className={`rounded-md border px-3 py-2 text-sm ${variantClassName[variant]} ${className}`}
    >
      {children}
    </p>
  );
}
