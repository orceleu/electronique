"use client";
import { appName } from "@/app/constKey/constKey";
import { Button } from "@/components/ui/button";
import { ArrowLeftIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import WaveLengh from "./WaveLengh";
import Frequency from "./Frequency";

export default function FrequencyConverter() {
  const [selectedBand, setSelectedBand] = useState<number>(0);
  const route = useRouter();
  const renderSelectedComponent = () => {
    switch (selectedBand) {
      case 0:
        return <Frequency />;
      case 1:
        return <WaveLengh />;

      default:
        return null;
    }
  };

  return (
    <>
      <br />
      <br />
      <br />
      <br />
      <div className=" flex w-full justify-start fixed top-0 shadow-md bg-white">
        <Button variant="ghost" className="m-2" onClick={() => route.back()}>
          <ArrowLeftIcon />
        </Button>
        <pre className="my-auto mx-auto text-gray-700 font-bold text-center">
          {appName}: Frequency converter.
        </pre>
      </div>
      <div className="container mx-auto p-3">
        <h1 className="text-2xl font-bold mb-4 text-center">
          Frequency converter.
        </h1>
        <select
          className="border p-2 rounded"
          value={selectedBand}
          onChange={(e) => setSelectedBand(Number(e.target.value))}
        >
          <option value={0}>Frequency</option>
          <option value={1}>WaveLengh</option>
        </select>
        <div className="flex justify-center w-full">
          <div className="mt-4 w-full max-w-[1000px] border p-1 rounded-md shadow md">
            {renderSelectedComponent()}
          </div>
        </div>
      </div>{" "}
    </>
  );
}
