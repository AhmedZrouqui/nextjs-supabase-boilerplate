import type { Json } from "@/lib/supabase/database.types";

export function JsonLd({ data }: { data: Json }) {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replaceAll("<", "\\u003c"),
      }}
      type="application/ld+json"
    />
  );
}
