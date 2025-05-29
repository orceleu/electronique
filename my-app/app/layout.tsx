import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "./auth/context/AuthContext";
import { PREVIEW_IMG_META } from "./constKey/constKey";
import { GoogleAnalytics } from "@next/third-parties/google";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI-powered personalized electronics learning platform.",
  description:
    "Understand electronics like never before — access smart calculators, expert-level schematics, and an AI that explains everything.",
  openGraph: {
    description:
      "Understand electronics like never before — access smart calculators, expert-level schematics, and an AI that explains everything.",
    siteName: "Circuitskills",
    type: "website",
    images: [
      {
        url: PREVIEW_IMG_META,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AuthProvider>
          {children}
          <Toaster />
        </AuthProvider>
      </body>
      <GoogleAnalytics gaId="G-PGV109QGSL" />
    </html>
  );
}
