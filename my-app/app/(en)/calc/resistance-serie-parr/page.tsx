import ResistanceCalculator from "./Calculation";
import { Separator } from "@/components/ui/separator";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";
const ResistanceCalc = () => {
  return (
    <main>
      <div className="p-2 md:p-[100px] bg-gray-50">
        <ResistanceCalculator />
        <Separator className="my-10" />
      </div>
      <GetFullAccessSEO />
    </main>
  );
};

export default ResistanceCalc;
