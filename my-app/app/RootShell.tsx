import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "./auth/context/AuthContext";
import NavBar from "./clientComponent/navBar";
import ScrollButton from "./clientComponent/ScrollButton";
import ConsentManager from "./clientComponent/ConsentManager";
import { I18nProvider } from "./i18n/client";
import { isRtl } from "./i18n/languages";
import { getClientDict } from "./i18n/server";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/** Common page frame: (en)/layout.tsx and (intl)/[lang]/layout.tsx use it. */
export default async function RootShell({
  lang,
  children,
}: {
  lang: string;
  children: React.ReactNode;
}) {
  return (
    <html lang={lang} dir={isRtl(lang) ? "rtl" : "ltr"}>
      <AuthProvider>
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
          <I18nProvider lang={lang} dict={await getClientDict(lang)}>
            <NavBar />
            {children}
            <ScrollButton />

            <Toaster />
            <ConsentManager />
          </I18nProvider>
        </body>
      </AuthProvider>
    </html>
  );
}
