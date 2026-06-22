import "@mantine/core/styles.css";

import type { Metadata } from "next";
import Script from "next/script";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { ColorSchemeScript, MantineProvider, mantineHtmlProps } from "@mantine/core";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { LazyEstimateRequestModal } from "@/components/LazyEstimateRequestModal";
import { LocalBusinessJsonLd } from "@/components/LocalBusinessJsonLd";
import { MarketingSourceCapture } from "@/components/MarketingSourceCapture";
import { SITE_NAME, SITE_URL, s3Image, DEFAULT_OG_IMAGE, ADDRESS } from "@/lib/site";
import { theme } from "@/lib/theme";
import "./globals.css";

const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "G-069W13DE77";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_NAME} | Painting Services in Summit & Wasatch Counties`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Interior painting, exterior painting, and free painting estimates in Park City, Summit & Wasatch County since 1987. Quality craftsmanship and reliable service.",
  other: {
    "geo.region": `US-${ADDRESS.region}`,
    "geo.placename": ADDRESS.city,
    "geo.position": "40.6461;-111.498",
    ICBM: "40.6461, -111.498",
  },
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_NAME,
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: s3Image("images/companyFavicon.ico"),
    apple: s3Image("images/apple-touch-icon.png"),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript defaultColorScheme="light" />
        <LocalBusinessJsonLd />
        <link rel="preconnect" href="https://rl-peek-public-resources.s3.us-east-1.amazonaws.com" crossOrigin="anonymous" />
        <Script
          id="gtag-init"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_MEASUREMENT_ID}');
            `,
          }}
        />
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="lazyOnload"
          async
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen antialiased`}
        suppressHydrationWarning
      >
        <MantineProvider theme={theme} defaultColorScheme="light">
          <Suspense fallback={null}>
            <MarketingSourceCapture />
          </Suspense>
          <Header />
          <main className="min-h-[60vh]">{children}</main>
          <Footer />
          <LazyEstimateRequestModal />
        </MantineProvider>
      </body>
    </html>
  );
}
