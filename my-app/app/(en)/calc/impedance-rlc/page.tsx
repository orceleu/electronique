import ImpedanceCalculator from "./ImpedanceCalculator";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";
import { Separator } from "@/components/ui/separator";

export default function ImpedanceCalc() {
  return (
    <main>
      <div className="p-2 md:p-[100px] bg-gray-50">
        <ImpedanceCalculator />
        <Separator className="my-10" />
      </div>
      <GetFullAccessSEO />
    </main>
  );
}
