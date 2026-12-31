import CalcFrame from "@/app/views/CalcFrame";
import { calcMetadata } from "@/app/lib/calc-pages";

export const generateMetadata = () =>
  calcMetadata("en", "serie-parr-eq-capacitor");

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <CalcFrame lang="en" slug="serie-parr-eq-capacitor">
      {children}
    </CalcFrame>
  );
}
