import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "./auth/context/AuthContext";
import { PREVIEW_IMG_META } from "./constKey/constKey";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "The ultimate den for those who live, breathe, and build electronics.",

  description:
    "Whether you're just starting out or a confirmed electronics enthusiast, master circuit design with a wealth of resources—including AI trained on every schematic and component. Get access to calculators, downloadable eBooks, and an extensive parts library. All in one platform built for fast learning, building, and progress.",
  openGraph: {
    description:
      "master circuit design with a wealth of resources—including AI trained on every schematic and component. Get access to calculators, downloadable eBooks, and an extensive parts library. All in one platform built for fast learning, building, and progress.",
    siteName: "circuitskills",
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
    </html>
  );
}
