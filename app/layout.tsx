import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata, Viewport } from "next";

import { siteConfig } from "@/config";

import "@fontsource/baloo-2/600.css";
import "@fontsource/baloo-2/700.css";
import "@fontsource/baloo-2/800.css";
import "@fontsource/mukta/400.css";
import "@fontsource/mukta/500.css";
import "@fontsource/mukta/600.css";
import "@fontsource/mukta/700.css";
import "./globals.css";
import "@/components/characters/characters.css";

export const viewport: Viewport = { themeColor: "#2b2670" };
export const metadata: Metadata = siteConfig;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <ClerkProvider appearance={{ variables: { colorPrimary: "#1f8a5b", borderRadius: "14px", fontFamily: "Mukta, sans-serif" } }} signInUrl="/sign-in" signUpUrl="/sign-up" telemetry={false} afterSignOutUrl="/">
      <html lang="en"><body>{children}</body></html>
    </ClerkProvider>
  );
}
