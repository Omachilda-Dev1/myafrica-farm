import React from "react"
import type { Metadata, Viewport } from "next";
import { Outfit, Playfair_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "MyAfrica Farm",
  description: "Empowering Africa through sustainable agriculture and agritech innovation",
  keywords: [
    "agricultural investment",
    "African farms",
    "sustainable investing",
    "agritech",
    "farm ROI",
    "MyAfrica Farm",
    "sustainable agriculture",
    "agritech innovation",
  ],
  authors: [{ name: "MyAfrica Farm" }],
  creator: "MyAfrica Farm",
  publisher: "MyAfrica Farm",
  metadataBase: new URL("https://myafrica-farm.vercel.app"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://myafrica-farm.vercel.app",
    title: "MyAfrica Farm",
    description: "Empowering Africa through sustainable agriculture and agritech innovation",
    siteName: "MyAfrica Farm",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "MyAfrica Farm - Empowering Africa through sustainable agriculture",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MyAfrica Farm",
    description: "Empowering Africa through sustainable agriculture and agritech innovation",
    images: ["/og-image.png"],
    creator: "@myafricafarm",
  },
  icons: {
    icon: [
      {
        url: "/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
      {
        url: "/favicon.ico",
        sizes: "any",
      },
    ],
    apple: [
      {
        url: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
    other: [
      {
        rel: "mask-icon",
        url: "/safari-pinned-tab.svg",
        color: "#22c55e",
      },
    ],
  },
  manifest: "/site.webmanifest",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#22c55e" },
    { media: "(prefers-color-scheme: dark)", color: "#16a34a" },
  ],
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "MyAfrica Farm",
    "description": "Empowering Africa through sustainable agriculture and agritech innovation",
    "url": "https://myafrica-farm.vercel.app",
    "logo": "https://myafrica-farm.vercel.app/og-image.png",
    "sameAs": [
      "https://twitter.com/myafricafarm",
      "https://linkedin.com/company/myafricafarm"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "customer service",
      "availableLanguage": "English"
    }
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body
        className={`${outfit.variable} ${playfair.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
