import { Separator } from "@/components/ui/separator";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";
import PowerFactorCalculator from "./containt";

export default function PuissanceacDc() {
  return (
    <main>
      <div className="p-2 md:p-[100px] bg-gray-50">
        <PowerFactorCalculator />
        <Separator className="my-10" />
      </div>
      <GetFullAccessSEO />
    </main>
  );
}
