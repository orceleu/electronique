import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "./auth/context/AuthContext";
import { PREVIEW_IMG_META, WEBSITE_URL } from "./constKey/constKey";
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
  title: "Circuitskills - Learn electronics smarter, faster, deeper.",
  description:
    "Understand electronics like never before — access smart calculators, expert-level schematics,Ebooks and an AI that explains everything.",
  keywords: [
    "learn electronics",
    "electronics schematics",
    "circuit calculator",
    "electronique",
    "CircuitSkills",
    "resistor",
    "Capacitor",
    "Diode",
    "Transistor",
    "MOSFET",
    "Arduino",
    "Aop amplifier",
  ],

  openGraph: {
    description:
      "Understand electronics like never before — access smart calculators, expert-level schematics, and an AI that explains everything.",
    siteName: "Circuitskills",
    type: "website",
    url: `${WEBSITE_URL}`,
    images: [
      {
        url: PREVIEW_IMG_META,
        width: 1200,
        height: 630,
        alt: "Learn Electronics with CircuitSkills",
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
