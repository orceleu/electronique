import CalcFrame from "@/app/views/CalcFrame";
import { calcMetadata } from "@/app/lib/calc-pages";

export const generateMetadata = () =>
  calcMetadata("en", "capacitor-conception");

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <CalcFrame lang="en" slug="capacitor-conception">
      {children}
    </CalcFrame>
  );
}
