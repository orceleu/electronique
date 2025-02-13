"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

function PuissanceDC() {
  const [tension, setTension] = useState("");
  const [intensite, setIntensite] = useState("");
  const [result, setResult] = useState<string | null>(null);

  const computePower = (tension: number, intensite: number) => {
    return (tension * intensite).toFixed(2);
  };

  const handleCompute = () => {
    if (!tension || !intensite) {
      alert("Veuillez remplir tous les champs.");
      return;
    }

    const t = parseFloat(tension);
    const i = parseFloat(intensite);

    setResult(`${computePower(t, i)} W`);
  };

  const handleClear = () => {
    setTension("");
    setIntensite("");
    setResult(null);
  };

  return (
    <div className="max-w-lg mx-auto p-4 border rounded-lg shadow-md bg-gray-50">
      <h2 className="text-xl font-bold text-center mb-4">
        Calcul de Puissance DC
      </h2>

      <div className="flex flex-col gap-3">
        <Input
          type="number"
          placeholder="Tension (V)"
          value={tension}
          onChange={(e) => setTension(e.target.value)}
          className="p-2 border rounded-md"
        />
        <Input
          type="number"
          placeholder="Intensité (A)"
          value={intensite}
          onChange={(e) => setIntensite(e.target.value)}
          className="p-2 border rounded-md"
        />

        <Button
          onClick={handleCompute}
          className="p-2 bg-gray-600 text-white rounded-md"
        >
          Compute
        </Button>
        <button
          onClick={handleClear}
          className="p-2 bg-red-500 text-white rounded-md"
        >
          Reset
        </button>

        {result && (
          <div className="p-2 border rounded-md bg-white">
            <pre className="whitespace-pre-wrap text-center">{result}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

function PuissanceAC() {
  const [tension, setTension] = useState("");
  const [intensite, setIntensite] = useState("");
  const [angle, setAngle] = useState("");
  const [result, setResult] = useState<string | null>(null);

  const computeActivePower = (
    tension: number,
    intensite: number,
    dephasage: number
  ) => {
    const angleEnRadians = (Math.PI / 180) * dephasage;
    return (tension * intensite * Math.cos(angleEnRadians)).toFixed(2);
  };

  const computeReActivePower = (
    tension: number,
    intensite: number,
    dephasage: number
  ) => {
    const angleEnRadians = (Math.PI / 180) * dephasage;
    return (tension * intensite * Math.sin(angleEnRadians)).toFixed(2);
  };

  const computeApparentPower = (tension: number, intensite: number) => {
    return (tension * intensite).toFixed(2);
  };

  const handleCompute = () => {
    if (!tension || !intensite || !angle) {
      alert("Veuillez remplir tous les champs.");
      return;
    }

    const t = parseFloat(tension);
    const i = parseFloat(intensite);
    const a = parseFloat(angle);

    setResult(
      `Active: ${computeActivePower(
        t,
        i,
        a
      )} W\nReactive: ${computeReActivePower(
        t,
        i,
        a
      )} VAR\nApparente: ${computeApparentPower(t, i)} VA`
    );
  };

  const handleClear = () => {
    setTension("");
    setIntensite("");
    setAngle("");
    setResult(null);
  };

  return (
    <div className="max-w-lg mx-auto p-4 rounded-lg shadow-md mt-10 bg-gray-50">
      <h2 className="text-xl font-bold text-center mb-4">
        Calcul de Puissance AC
      </h2>

      <div className="flex flex-col gap-3">
        <Input
          type="number"
          placeholder="Tension (V)"
          value={tension}
          onChange={(e) => setTension(e.target.value)}
          className="p-2 border rounded-md"
        />
        <Input
          type="number"
          placeholder="Intensité (A)"
          value={intensite}
          onChange={(e) => setIntensite(e.target.value)}
          className="p-2 border rounded-md"
        />
        <Input
          type="number"
          placeholder="Angle de déphasage (°)"
          value={angle}
          onChange={(e) => setAngle(e.target.value)}
          className="p-2 border rounded-md"
        />

        <Button
          onClick={handleCompute}
          className="p-2 bg-gray-600 text-white rounded-md"
        >
          Compute
        </Button>
        <Button
          onClick={handleClear}
          className="p-2 bg-red-500 text-white rounded-md"
        >
          Reset
        </Button>

        {result && (
          <div className="p-2 border rounded-md bg-white">
            <pre className="whitespace-pre-wrap text-center">{result}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

export default function PuissanceAcDc() {
  const [selectedOption, setSelectedOption] = useState<"DC" | "AC">("DC");

  return (
    <>
      <div className="max-w-lg mx-auto mt-[100px] p-4">
        <h1 className="text-xl font-bold text-center mb-4">
          Calculateur de Puissance AC/DC
        </h1>

        <select
          value={selectedOption}
          onChange={(e) => setSelectedOption(e.target.value as "DC" | "AC")}
          className="w-full p-2 border rounded-md mb-4"
        >
          <option value="DC">Puissance DC</option>
          <option value="AC">Puissance AC</option>
        </select>

        <div>{selectedOption === "DC" ? <PuissanceDC /> : <PuissanceAC />}</div>
      </div>{" "}
    </>
  );
}
