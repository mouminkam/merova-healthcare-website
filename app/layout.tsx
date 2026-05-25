import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Syne } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Merova Healthcare Holding | Integrated MedTech Investment Platform",
  description:
    "Merova Healthcare Holding is a first-of-its-kind integrated MedTech investment, manufacturing, and marketing platform headquartered in Abu Dhabi, UAE. Targeting 3-5x ROI with dual equity and operating returns.",
  keywords: [
    "MedTech",
    "Healthcare Investment",
    "Abu Dhabi",
    "GCC",
    "MENA",
    "Medical Devices",
    "Contract Manufacturing",
    "Healthcare Platform",
    "Venture Capital",
    "Private Equity",
  ],
  authors: [{ name: "Merova Healthcare Holding Ltd" }],
  openGraph: {
    title: "Merova Healthcare Holding | Integrated MedTech Investment Platform",
    description:
      "First-of-its-kind integrated MedTech investment, manufacturing, and marketing platform in the GCC.",
    type: "website",
    locale: "en_US",
    siteName: "Merova Healthcare",
  },
  twitter: {
    card: "summary_large_image",
    title: "Merova Healthcare Holding",
    description:
      "Integrated MedTech investment, manufacturing, and marketing platform headquartered in Abu Dhabi.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#1A1825",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${syne.variable}`}>
      <body className="font-sans antialiased bg-[#1A1825] text-white">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
