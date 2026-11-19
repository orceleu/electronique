import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "./auth/context/AuthContext";
import { GoogleAnalytics } from "@next/third-parties/google";
import NavBar from "./clientComponent/navBar";
import MetaPixel from "./clientComponent/MetaPixel";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `Learn electronics smarter, deeper & faster.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <AuthProvider>
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
          <NavBar />
          {children}

          <Toaster />
          <MetaPixel />
        </body>
      </AuthProvider>
      <GoogleAnalytics gaId="G-PGV109QGSL" />
    </html>
  );
}
//<AiSidechat />
//<Footer />
