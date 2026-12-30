import type { Metadata } from "next";
import RootShell from "../RootShell";

export const metadata: Metadata = {
  title: `Learn electronics smarter, deeper & faster.`,
};

export default function EnglishLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <RootShell lang="en">{children}</RootShell>;
}
