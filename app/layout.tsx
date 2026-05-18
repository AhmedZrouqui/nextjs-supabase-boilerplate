import type { Metadata } from "next";
import { Suspense } from "react";

import { ToastProvider } from "@/components/notifications/toast-provider";
import { UrlToast } from "@/components/notifications/url-toast";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nextjs - Stripe - Supabase Boilerplate",
  description: "AI-ready SaaS starter built with Next.js and Supabase.",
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
