import CalcFrame from "@/app/views/CalcFrame";
import { calcMetadata } from "@/app/lib/calc-pages";

export const generateMetadata = () => calcMetadata("en", "inductor-serie-parr");

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <CalcFrame lang="en" slug="inductor-serie-parr">
      {children}
    </CalcFrame>
  );
}
