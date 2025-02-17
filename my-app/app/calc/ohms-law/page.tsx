"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import { useState } from "react";
import ohmsLaw from "@/public/ohms-law-formula-wheel.png";
import { ArrowLeftIcon } from "lucide-react";
import { appName } from "@/app/constKey/constKey";
import { useRouter } from "next/navigation";
const OhmLaw = () => {
  const [voltage, setVoltage] = useState<string>("");
  const [resistance, setResistance] = useState<string>("");
  const [current, setCurrent] = useState<string>("");
  const [power, setPower] = useState<string>("");
  const route = useRouter();
  const calculate = () => {
    let U = parseFloat(voltage);
    let R = parseFloat(resistance);
    let I = parseFloat(current);
    let P = parseFloat(power);

    if (!isNaN(U) && !isNaN(R)) I = U / R;
    if (!isNaN(U) && !isNaN(I)) R = U / I;
    if (!isNaN(R) && !isNaN(I)) U = R * I;
    if (!isNaN(U) && !isNaN(I)) P = U * I;
    if (!isNaN(U) && !isNaN(R)) P = (U * U) / R;
    if (!isNaN(R) && !isNaN(I)) P = R * (I * I);
    if (!isNaN(P) && !isNaN(I)) U = P / I;
    if (!isNaN(P) && !isNaN(R)) U = Math.sqrt(P * R);
    if (!isNaN(P) && !isNaN(U)) I = P / U;
    if (!isNaN(P) && !isNaN(R)) I = Math.sqrt(P / R);
    if (!isNaN(P) && !isNaN(I)) R = P / (I * I);
    if (!isNaN(P) && !isNaN(U)) R = (U * U) / P;

    setVoltage(U ? U.toFixed(2) : "");
    setResistance(R ? R.toFixed(2) : "");
    setCurrent(I ? I.toFixed(2) : "");
    setPower(P ? P.toFixed(2) : "");
  };

  const clearFields = () => {
    setVoltage("");
    setResistance("");
    setCurrent("");
    setPower("");
  };

  return (
    <>
      <div className=" flex w-full justify-start fixed top-0 shadow-md bg-white">
        <Button variant="ghost" className="m-2" onClick={() => route.back()}>
          <ArrowLeftIcon />
        </Button>
        <pre className="my-auto mx-auto text-gray-700 font-bold text-center">
          {appName}: ohm&apos;s law calculation.
        </pre>
      </div>
      <div className="p-6 max-w-md mx-auto bg-gray-100 shadow-md rounded-lg mt-[100px]">
        <h2 className="text-xl font-semibold mb-4 text-center">
          Ohm&apos;s Law
        </h2>
        <p className="text-center text-gray-600 my-5">
          (Leave two field empty to compute it&apos;s value.)
        </p>
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <Input
              type="text"
              placeholder="Tension (V)"
              value={voltage}
              onChange={(e) => setVoltage(e.target.value)}
              className="w-full p-2 border rounded"
            />
            <p className="text-gray-600 font-bold ">Volts.</p>
          </div>
          <div className="flex items-center gap-3">
            <Input
              type="text"
              placeholder="Résistance "
              value={resistance}
              onChange={(e) => setResistance(e.target.value)}
              className="w-full p-2 border rounded"
            />
            <p className="text-gray-600 font-bold ">(Ω).</p>
          </div>
          <div className="flex items-center gap-3">
            {" "}
            <Input
              type="text"
              placeholder="Intensité (A)"
              value={current}
              onChange={(e) => setCurrent(e.target.value)}
              className="w-full p-2 border rounded"
            />
            <p className="text-gray-600 font-bold ">A.</p>
          </div>
          <div className="flex items-center gap-3">
            <Input
              type="text"
              placeholder="Puissance (W)"
              value={power}
              onChange={(e) => setPower(e.target.value)}
              className="w-full p-2 border rounded"
            />
            <p className="text-gray-600 font-bold ">W.</p>
          </div>
        </div>
        <div className=" mt-4">
          <Button
            onClick={calculate}
            className="px-4 py-2 bg-gray-600 my-4 w-full text-white rounded"
          >
            Compute
          </Button>
          <Button
            onClick={clearFields}
            className="px-4 py-2 bg-red-500 w-full text-white rounded"
          >
            Clear
          </Button>
        </div>{" "}
        <div className="flex justify-center">
          <Image
            src={ohmsLaw}
            alt=""
            className="size-[150px] md:size-[300px] my-10"
          />
        </div>
      </div>{" "}
      <br />
      <br />
      <br />
    </>
  );
};

export default OhmLaw;
