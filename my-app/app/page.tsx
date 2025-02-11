import Image from "next/image";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";
import SelectTab from "./clientComponent/selectTab";
import electrorep from "../public/electroniquerep1.png";
export default function Home() {
  const NavBar = dynamic(() => import("./clientComponent/navBar"), {
    loading: () => <p>Loading...</p>,
  });
  const Select = dynamic(() => import("./clientComponent/selectTab"), {
    loading: () => <p>Loading...</p>,
  });
  const GetFullaccess = dynamic(
    () => import("././clientComponent/getFullaccess"),
    {
      loading: () => <p>Loading...</p>,
    }
  );
  return (
    <div>
      <NavBar />
      <main>
        <br />
        <br />
        <br />
        <br />
        <Image
          className="dark:invert w-full"
          src={electrorep}
          alt="electro representation"
          height={200}
          priority
        />

        <p className="text-4xl font-bold text-center mt-[100px]">
          A simple way to learn electronics
        </p>
        <p className="text-gray-500 my-5 text-center">
          (Get access to a thousant of ressources, schematic, and calculation)
        </p>

        <SelectTab />
      </main>
      <div className="flex my-auto justify-end end-3 bg-gray-100 w-full h-[100px] fixed bottom-0">
        <GetFullaccess />
      </div>
    </div>
  );
}
