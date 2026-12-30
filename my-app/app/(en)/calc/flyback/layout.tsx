import CalcFrame from "@/app/views/CalcFrame";
import { calcMetadata } from "@/app/lib/calc-pages";

export const generateMetadata = () => calcMetadata("en", "flyback");

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <CalcFrame lang="en" slug="flyback">
      {children}
    </CalcFrame>
  );
}
