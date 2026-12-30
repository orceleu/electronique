import type { Metadata } from "next";
import RootShell from "../../RootShell";
import { DEFAULT_LANG, READY } from "../../i18n/languages";

export const dynamicParams = false;
export const generateStaticParams = () =>
  READY.filter((lang) => lang !== DEFAULT_LANG).map((lang) => ({ lang }));

export const metadata: Metadata = { title: "CircuitSkill" };

export default async function TranslatedLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode; params: Promise<{ lang: string }> }>) {
  return <RootShell lang={(await params).lang}>{children}</RootShell>;
}
