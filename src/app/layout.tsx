import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Luxe Beauty Salon | Premium Hair, Skin & Spa Services",
  description: "Experience luxury beauty treatments at Luxe Beauty Salon. Book appointments for haircuts, facials, makeup, spa, and manicure services. Transform your look today.",
  keywords: ["beauty salon", "haircut", "facial", "makeup", "spa", "manicure", "beauty appointments", "salon booking"],
  authors: [{ name: "Luxe Beauty Salon" }],
  openGraph: {
    title: "Luxe Beauty Salon | Premium Hair, Skin & Spa Services",
    description: "Book your beauty appointment at Luxe Beauty Salon. Premium hair, skin & spa services.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} antialiased`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
