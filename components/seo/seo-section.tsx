import type { ReactNode } from "react";

export function SeoSection({
  children,
  eyebrow,
  title,
}: {
  children?: ReactNode;
  eyebrow: string;
  title: string;
}) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="max-w-2xl">
        <p className="text-sm font-medium text-emerald-700">{eyebrow}</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-normal text-zinc-950">
          {title}
        </h2>
      </div>
      {children ? <div className="mt-8">{children}</div> : null}
    </section>
  );
}
