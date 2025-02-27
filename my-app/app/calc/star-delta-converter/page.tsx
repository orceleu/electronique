"use client";
import { appName } from "@/app/constKey/constKey";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeftIcon } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import stardel from "@/public/star_delta.png";
const StarToDeltaCalculator = () => {
  const [r1, setR1] = useState("");
  const [r2, setR2] = useState("");
  const [r3, setR3] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const route = useRouter();
  const computeR = () => {
    try {
      const R1 = parseFloat(r1);
      const R2 = parseFloat(r2);
      const R3 = parseFloat(r3);

      if (isNaN(R1) || isNaN(R2) || isNaN(R3)) {
        setResult("Please enter valid resistances.");
        return;
      }

      const commonTerm = R1 * R2 + R2 * R3 + R3 * R1;
      const deltaR1 = commonTerm / R1;
      const deltaR2 = commonTerm / R2;
      const deltaR3 = commonTerm / R3;

      setResult(
        `R1: ${deltaR1.toFixed(2)} Ω\nR2: ${deltaR2.toFixed(
          2
        )} Ω\nR3: ${deltaR3.toFixed(2)} Ω`
      );
    } catch (e) {
      setResult("Error computing resistance values.");
    }
  };

  return (
    <>
      {" "}
      <div className=" flex w-full justify-start fixed top-0 shadow-md bg-white">
        <Button variant="ghost" className="m-2" onClick={() => route.back()}>
          <ArrowLeftIcon />
        </Button>
        <pre className="my-auto mx-auto text-gray-700 font-bold text-center">
          {appName}:Star to Delta Calculator.
        </pre>
      </div>
      <br />
      <br />
      <br />
      <div className="p-4 w-full max-w-md mx-auto bg-gray-100 rounded-lg shadow-md">
        <h2 className="text-lg font-bold mb-4 text-center ">
          Star to Delta Calculator.
        </h2>

        <label className="block mb-2">Resistance R1 (Ω):</label>
        <Input
          type="number"
          className="w-full p-2 border rounded mb-2"
          value={r1}
          onChange={(e) => setR1(e.target.value)}
        />

        <label className="block mb-2">Resistance R2 (Ω):</label>
        <Input
          type="number"
          className="w-full p-2 border rounded mb-2"
          value={r2}
          onChange={(e) => setR2(e.target.value)}
        />

        <label className="block mb-2">Resistance R3 (Ω):</label>
        <Input
          type="number"
          className="w-full p-2 border rounded mb-4"
          value={r3}
          onChange={(e) => setR3(e.target.value)}
        />

        <Button
          className="w-full bg-gray-600 text-white p-2 rounded mb-2"
          onClick={computeR}
        >
          Compute
        </Button>
        <Button
          className="w-full bg-red-500 text-white p-2 rounded"
          onClick={() => {
            setR1("");
            setR2("");
            setR3("");
            setResult(null);
          }}
        >
          Clear
        </Button>
        <div className="my-4 p-4 bg-white border rounded-md text-center">
          <div className="flex justify-center">
            <pre className="mt-4 font-bold text-center whitespace-pre-wrap">
              {result || "-"}
            </pre>
          </div>
        </div>

        <Image src={stardel} alt="" className="my-3 rounded-md" />
      </div>
      <br />
      <br />
      <br />
    </>
  );
};

export default StarToDeltaCalculator;
