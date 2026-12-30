import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";
import { Separator } from "@/components/ui/separator";
import Containt from "./Calculation";

const Ohmlaw = () => {
  return (
    <main>
      <div className="p-2 md:p-[100px] bg-gray-50">
        <Containt />
        <Separator className="my-10" />
      </div>
      <GetFullAccessSEO />
    </main>
  );
};

export default Ohmlaw;
