"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeftIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import deldats from "@/public/star_delta.png";
import Image from "next/image";
import { appName } from "@/app/constKey/constKey";
const DeltaToStar = () => {
  const [r1, setR1] = useState("");
  const [r2, setR2] = useState("");
  const [r3, setR3] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const route = useRouter();
  const computeR = () => {
    const valR1 = parseFloat(r1);
    const valR2 = parseFloat(r2);
    const valR3 = parseFloat(r3);

    if (isNaN(valR1) || isNaN(valR2) || isNaN(valR3)) {
      alert("Please enter valid numbers for all resistances.");
      return;
    }

    const denominator = valR1 + valR2 + valR3;
    const resR1 = (valR1 * valR3) / denominator;
    const resR2 = (valR1 * valR2) / denominator;
    const resR3 = (valR3 * valR2) / denominator;

    setResult(
      `R1: ${resR1.toFixed(2)} ohm(s)\nR2: ${resR2.toFixed(
        2
      )} ohm(s)\nR3: ${resR3.toFixed(2)} ohm(s)`
    );
  };

  const clearFields = () => {
    setR1("");
    setR2("");
    setR3("");
    setResult(null);
  };

  return (
    <>
      <div className=" flex w-full justify-start fixed top-0 shadow-md bg-white">
        <Button variant="ghost" className="m-2" onClick={() => route.back()}>
          <ArrowLeftIcon />
        </Button>
        <pre className="my-auto mx-auto text-gray-700 font-bold text-center">
          {appName}: Delta to Star Conversion.
        </pre>
      </div>
      <div className="max-w-md mx-auto p-6 bg-gray-100 shadow-lg rounded-xl mt-[100px]">
        <h2 className="text-xl font-bold text-center mb-4">
          Delta to Star Conversion.
        </h2>
        <div className="space-y-4">
          <Input
            type="number"
            placeholder="Enter R1"
            value={r1}
            onChange={(e) => setR1(e.target.value)}
            className="w-full p-2 border rounded-md"
          />
          <Input
            type="number"
            placeholder="Enter R2"
            value={r2}
            onChange={(e) => setR2(e.target.value)}
            className="w-full p-2 border rounded-md"
          />
          <Input
            type="number"
            placeholder="Enter R3"
            value={r3}
            onChange={(e) => setR3(e.target.value)}
            className="w-full p-2 border rounded-md"
          />
          <Button
            onClick={computeR}
            className="w-full bg-gray-500 text-white p-2 "
          >
            Compute
          </Button>
          <Button
            onClick={clearFields}
            className="w-full bg-red-500 text-white p-2 rounded-md hover:bg-gray-500"
          >
            reset
          </Button>
          <div className="my-4 p-4 bg-white border rounded-md text-center">
            <div className="flex justify-center">
              <pre className="mt-4 font-bold text-center whitespace-pre-wrap">
                {result || "-"}
              </pre>
            </div>
          </div>
        </div>
        <Image src={deldats} alt="" className="my-3 rounded-md" />
      </div>
      <br />
      <br />
      <br />
    </>
  );
};

export default DeltaToStar;
