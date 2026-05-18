import { ImageResponse } from "next/og";

import { siteConfig } from "@/lib/seo/site";

export const alt = `${siteConfig.name} SaaS starter`;
export const contentType = "image/png";
export const size = {
  height: 630,
  width: 1200,
};

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#09090b",
          color: "white",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          justifyContent: "space-between",
          padding: "72px",
          width: "100%",
        }}
      >
        <div style={{ color: "#34d399", fontSize: 32, fontWeight: 600 }}>
          {siteConfig.name}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05 }}>
            SaaS starter for AI-assisted builders
          </div>
          <div
            style={{
              color: "#d4d4d8",
              fontSize: 32,
              lineHeight: 1.35,
              marginTop: 32,
              maxWidth: 900,
            }}
          >
            Auth, billing, email, storage, SEO, docs, and agent rules already
            wired.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
