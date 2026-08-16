import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { WhatsappFab } from "@/components/site/whatsapp-fab";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz", "SOFT", "WONK"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Rahim Marble Company | Premium Marble Supplier & Manufacturer, Delhi",
    template: "%s | Rahim Marble Company",
  },
  description:
    "Rahim Marble Company is a premium marble dealer, manufacturer and supplier based in Delhi, offering Makrana marble, Indian marble, imported marble, granite, onyx and handcrafted marble products.",
  keywords: [
    "Rahim Marble Company",
    "Marble Supplier Delhi",
    "Marble Dealer",
    "Makrana Marble",
    "Indian Marble",
    "Premium Marble",
    "Marble Slabs",
    "Marble Manufacturer",
  ],
  openGraph: {
    title: "Rahim Marble Company | Premium Marble Supplier & Manufacturer",
    description:
      "Premium marble, stone and handicraft — sourced, manufactured and supplied from Delhi to projects across India.",
    url: siteUrl,
    siteName: "Rahim Marble Company",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rahim Marble Company | Premium Marble Supplier & Manufacturer",
    description:
      "Premium marble, stone and handicraft — sourced, manufactured and supplied from Delhi to projects across India.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsappFab />
      </body>
    </html>
  );
}
