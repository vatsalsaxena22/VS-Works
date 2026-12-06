import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { Analytics } from "@vercel/analytics/next";
// import { SpeedInsights } from "@vercel/speed-insights/next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const siteUrl = "https://vsworks.vercel.app";
const siteTitle = "VS Works | Websites, Apps & Technical Support";
const siteDescription =
  "Web development, app development, technical support, and consultancy for businesses ready to grow.";
const socialImage = { url: "/opengraph-image.svg", width: 1200, height: 630, alt: "VS Works — Digital studio for ambitious businesses" };

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | VS Works",
  },
  description: siteDescription,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  authors: [{ name: "VS Works", url: siteUrl }],
  creator: "VS Works",
  publisher: "VS Works",
  applicationName: "VS Works",
  keywords: [
    "VS Works",
    "web development",
    "web applications",
    "mobile apps",
    "digital products",
    "technical support",
    "technical consultancy",
  ],
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "VS Works",
    title: siteTitle,
    description: siteDescription,
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [socialImage],
  },
  icons: {
    icon: "/imgs/logo.png",
    apple: "/imgs/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body className="min-h-screen antialiased">
        <a
          href="#main"
          className="sr-only fixed left-4 top-4 z-100 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black focus:not-sr-only focus:outline-2 focus:outline-offset-4 focus:outline-white"
        >
          Skip to content
        </a>
        <Navbar />
        {children}
        <Footer />
        <Analytics />
        {/* <SpeedInsights /> */}
      </body>
    </html>
  );
}
