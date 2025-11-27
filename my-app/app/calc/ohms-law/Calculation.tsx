"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import { useState } from "react";
import ohmsLaw from "@/public/ohms-law-formula-wheel.png";
import { ArrowLeftIcon } from "lucide-react";
import {
  appName,
  calc_h_3_title,
  calc_wrapper,
  grid_container,
  h_1,
  h_2,
  paragraph,
  paragraph_bar,
  text_container,
} from "@/app/constKey/constKey";
import { useRouter } from "next/navigation";
import AutoPromotion from "@/app/clientComponent/autoPromotion";
const Containt = () => {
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
      <div className={grid_container}>
        <div className={text_container}>
          <h1 className={h_1}> Ohm&apos;s Law calculator</h1>
          <p className={paragraph}>
            Understand and apply Ohm&apos;s Law effortlessly with our{" "}
            <strong>Ohm&apos;s Law Calculator</strong>: the essential tool for
            determining the relationship between voltage (V), current (I),
            resistance (R), and power (P).
          </p>
          <h2 className={h_2}>What is Ohm&apos;s Law?</h2>
          <p className={paragraph_bar}>
            Ohm&apos;s Law defines the relationship between{" "}
            <strong>voltage</strong> , <strong>current</strong>, and{" "}
            <strong>resistance</strong> in an electrical circuit: V = I × R It
            means that the voltage (V) across a resistor equals the current (I)
            flowing through it multiplied by its resistance (R). This principle
            is fundamental for analyzing and designing electronic circuits.
          </p>
          <h2 className={h_2}>Power Calculation</h2>
          <p className={paragraph_bar}>
            The calculator also determines electrical power (P) using these
            related formulas:
          </p>
          <ul>
            <li>P = V × I</li>
            <li>P = I² × R</li>
            <li>P = V² / R</li>
          </ul>
          <AutoPromotion />
        </div>
        <div>
          <div className={calc_wrapper}>
            <h3 className={calc_h_3_title}>Ohm&apos;s Law calculator</h3>
            <p className="text-center text-gray-600 my-5">
              (Leave two field empty to compute it&apos;s value.)
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <Input
                  type="number"
                  placeholder="V"
                  value={voltage}
                  onChange={(e) => setVoltage(e.target.value)}
                  className="w-full p-2 border rounded"
                />
                <p className="text-gray-600 font-bold ">Volts.</p>
              </div>
              <div className="flex items-center gap-3">
                <Input
                  type="number"
                  placeholder="R "
                  value={resistance}
                  onChange={(e) => setResistance(e.target.value)}
                  className="w-full p-2 border rounded"
                />
                <p className="text-gray-600 font-bold ">(Ω).</p>
              </div>
              <div className="flex items-center gap-3">
                {" "}
                <Input
                  type="number"
                  placeholder="Current"
                  value={current}
                  onChange={(e) => setCurrent(e.target.value)}
                  className="w-full p-2 border rounded"
                />
                <p className="text-gray-600 font-bold ">Amps.</p>
              </div>
              <div className="flex items-center gap-3">
                <Input
                  type="number"
                  placeholder="Power"
                  value={power}
                  onChange={(e) => setPower(e.target.value)}
                  className="w-full p-2 border rounded"
                />
                <p className="text-gray-600 font-bold ">Watts.</p>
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
          </div>
        </div>
      </div>
    </>
  );
};

export default Containt;
