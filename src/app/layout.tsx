import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource/ibm-plex-mono/600.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vipani | Business Technology & Digital Solutions",
  description:
    "Vipani helps businesses grow with ERP solutions, website development, custom software, business automation, AI integrations, Meta ads, affiliate marketing, and IT services.",
  keywords: [
    "ERP implementation",
    "business technology",
    "digital transformation",
    "custom software development",
    "business automation",
    "enterprise systems",
    "VisPrisca",
    "web development",
    "cloud consulting",
    "Meta ads management",
    "Facebook and Instagram ads",
    "affiliate marketing",
  ],
  authors: [{ name: "Vipani — VisPrisca", url: "https://vipani.visprisca.com" }],
  creator: "VisPrisca",
  metadataBase: new URL("https://vipani.visprisca.com"),
  openGraph: {
    title: "Vipani | Business Technology & Digital Solutions",
    description:
      "Modernize operations, connect core business systems, and build scalable custom technology with Vipani — a VisPrisca company.",
    url: "https://vipani.visprisca.com",
    siteName: "Vipani",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vipani | Business Technology & Digital Solutions",
    description:
      "Enterprise ERP, custom software, business automation, and digital experiences engineered for real operational growth.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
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
        {children}
      </body>
    </html>
  );
}
