"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeftIcon } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import imagetransfo from "@/public/parametre_transformateur.png";
import { appName } from "@/app/constKey/constKey";
export default function TransformerCalculator() {
  const [up, setUp] = useState("");
  const [us, setUs] = useState("");
  const [np, setNp] = useState("");
  const [ns, setNs] = useState("");
  const [color, setColor] = useState("#0B0303");
  const route = useRouter();
  const handleCompute = () => {
    if (!np && !ns && !up && !us) {
      alert(
        "Veuillez remplir au moins trois champs pour calculer le quatrième."
      );
      return;
    }

    try {
      setColor("#F60202");
      let result;

      if (!np) {
        result = (parseFloat(ns) * parseFloat(up)) / parseFloat(us);
        setNp(result.toString());
      } else if (!ns) {
        result = (parseFloat(np) * parseFloat(us)) / parseFloat(up);
        setNs(result.toString());
      } else if (!us) {
        result = (parseFloat(up) * parseFloat(ns)) / parseFloat(np);
        setUs(result.toString());
      } else if (!up) {
        result = (parseFloat(us) * parseFloat(np)) / parseFloat(ns);
        setUp(result.toString());
      }
    } catch (e) {
      alert("Erreur de calcul. Veuillez vérifier les valeurs saisies.");
    }
  };

  const handleClear = () => {
    setColor("#0B0303");
    setUp("");
    setUs("");
    setNp("");
    setNs("");
  };

  return (
    <>
      {" "}
      <div className=" flex w-full justify-start fixed top-0 shadow-md bg-white">
        <Button variant="ghost" className="m-2" onClick={() => route.back()}>
          <ArrowLeftIcon />
        </Button>
        <pre className="my-auto mx-auto text-gray-700 font-bold text-center">
          {appName}: Transformer parameter.
        </pre>
      </div>
      <div className="p-4 max-w-md mx-auto bg-gray-100 mt-[100px] shadow-md rounded-md">
        <h1 className="text-xl font-bold text-center mb-4">
          Transformer parameter.
        </h1>
        <div className="flex flex-col gap-2">
          <Input
            type="number"
            placeholder="U Primaire"
            value={up}
            onChange={(e) => setUp(e.target.value)}
            className="border p-2 rounded"
            style={{ color }}
          />
          <Input
            type="number"
            placeholder="U Secondaire"
            value={us}
            onChange={(e) => setUs(e.target.value)}
            className="w-full"
            style={{ color }}
          />
          <Input
            type="number"
            placeholder="N Primaire"
            value={np}
            onChange={(e) => setNp(e.target.value)}
            className="w-full"
            style={{ color }}
          />
          <Input
            type="number"
            placeholder="N Secondaire"
            value={ns}
            onChange={(e) => setNs(e.target.value)}
            className="w-full"
            style={{ color }}
          />
        </div>
        <div className="flex justify-between mt-4">
          <Button
            onClick={handleCompute}
            className="bg-gray-600 text-white px-4 py-2 "
          >
            Compute
          </Button>
          <Button
            onClick={handleClear}
            className="bg-red-500 text-white px-4 py-2 
        "
          >
            reset
          </Button>
        </div>

        <Image src={imagetransfo} alt="" className="rounded-md my-5" />
      </div>
      <br />
      <br />
      <br />
    </>
  );
}
