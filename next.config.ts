import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      // Keep this above the avatar upload limit so React Hook Form/Zod can show
      // the 2MB validation error before Next.js rejects the request body.
      bodySizeLimit: "3mb",
    },
  },
};

export default nextConfig;
