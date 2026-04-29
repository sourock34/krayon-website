import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const manrope = Manrope({
  variable: "--font-headline",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: "Krayan | Managed Procurement Execution for Indian Enterprises",
    template: "%s | Krayan Procurement",
  },
  description:
    "India's premier managed procurement consultancy. Sourcing smarter, negotiating harder, and building stronger supply chains for the modern Indian enterprise.",
  keywords: [
    "procurement consulting India",
    "managed procurement",
    "supply chain consulting",
    "vendor management India",
    "strategic sourcing",
    "procurement outsourcing",
    "cost reduction consulting",
    "B2B procurement platform",
  ],
  authors: [{ name: "Krayan Procurement Consultancy" }],
  openGraph: {
    title: "Krayan | Managed Procurement Execution",
    description:
      "Sourcing smarter, negotiating harder, and building stronger supply chains for Indian enterprises.",
    type: "website",
    locale: "en_IN",
    siteName: "Krayan",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col antialiased overflow-x-hidden">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
