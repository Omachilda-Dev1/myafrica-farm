import type React from "react";
import type { Metadata, Viewport } from "next";
import { Urbanist } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const urbanist = Urbanist({
  subsets: ["latin"],
  variable: "--font-urbanist",
  display: "swap",
});

const description =
  "Invest from $1,000 in coffee, tea, cocoa and fruit farms in six African countries, and follow every harvest and payout from one dashboard.";

export const metadata: Metadata = {
  title: {
    default: "MyAfrica Farm",
    template: "%s · MyAfrica Farm",
  },
  description,
  applicationName: "MyAfrica Farm",
  metadataBase: new URL("https://myafrica-farm.vercel.app"),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "MyAfrica Farm",
    title: "MyAfrica Farm: farm investments across Africa",
    description,
    images: [{ url: "/share.jpg", width: 1200, height: 630, alt: "MyAfrica Farm" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "MyAfrica Farm: farm investments across Africa",
    description,
    images: ["/share.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#161616" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${urbanist.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="light" forcedTheme="light" enableSystem={false} disableTransitionOnChange>
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
