import CalcFrame from "@/app/views/CalcFrame";
import { calcMetadata } from "@/app/lib/calc-pages";

export const generateMetadata = () =>
  calcMetadata("en", "delta-star-converter");

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <CalcFrame lang="en" slug="delta-star-converter">
      {children}
    </CalcFrame>
  );
}
