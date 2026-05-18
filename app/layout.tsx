import type { Metadata } from "next";
import { Suspense } from "react";

import { ToastProvider } from "@/components/notifications/toast-provider";
import { UrlToast } from "@/components/notifications/url-toast";
import { absoluteUrl, siteConfig } from "@/lib/seo/site";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} Boilerplate`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.url),
  alternates: {
    canonical: absoluteUrl("/"),
  },
  applicationName: siteConfig.name,
  openGraph: {
    description: siteConfig.description,
    locale: "en_US",
    siteName: siteConfig.name,
    title: `${siteConfig.name} Boilerplate`,
    type: "website",
    url: absoluteUrl("/"),
  },
  twitter: {
    card: "summary_large_image",
    description: siteConfig.description,
    title: `${siteConfig.name} Boilerplate`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-white text-zinc-950">
        <ToastProvider>
          {children}
          <Suspense fallback={null}>
            <UrlToast />
          </Suspense>
        </ToastProvider>
      </body>
    </html>
  );
}
