import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "./auth/context/AuthContext";
import { GoogleAnalytics } from "@next/third-parties/google";
import { appName } from "./constKey/constKey";
import AiSidechat from "./clientComponent/aiSidechat";
import Footer from "./clientComponent/footer";
import NavBar from "./clientComponent/navBar";
import ClientWrapper from "./clientComponent/pixelWrapper";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${appName} - Learn electronics smarter, deeper & faster.`,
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
          <ClientWrapper />
          <NavBar />
          {children}
          <AiSidechat />
          <Toaster />
          <Footer />
        </body>
      </AuthProvider>
      <GoogleAnalytics gaId="G-PGV109QGSL" />
    </html>
  );
}
