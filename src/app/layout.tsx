import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource/ibm-plex-mono/600.css";
import "./globals.css";
import { SITE, organizationSchema } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Vipani | ERP, Websites, Custom Software & Growth Marketing",
    template: "%s",
  },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [
    "ERP implementation company",
    "Odoo ERPNext implementation",
    "website development company Bengaluru",
    "custom software development",
    "business process automation",
    "AI automation for business",
    "e-commerce development",
    "cloud and DevOps services",
    "UI/UX design agency",
    "IT consulting",
    "Meta ads management",
    "Facebook and Instagram ads agency",
    "affiliate marketing agency",
    "Vipani",
    "Visprisca",
  ],
  authors: [{ name: "Vipani — Visprisca Private Limited", url: SITE.url }],
  creator: SITE.legalName,
  publisher: SITE.legalName,
  category: "Business technology services",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Vipani | ERP, Websites, Custom Software & Growth Marketing",
    description: SITE.description,
    url: "/",
    siteName: SITE.name,
    locale: "en_US",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Vipani — business technology and growth marketing" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vipani | ERP, Websites, Custom Software & Growth Marketing",
    description: SITE.description,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#101114",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground font-sans antialiased selection:bg-brand-500 selection:text-white">
        <JsonLd data={organizationSchema()} />
        {children}
      </body>
    </html>
  );
}
