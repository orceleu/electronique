"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeftIcon } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import imagetransfo from "@/public/parametre_transformateur.png";
import trs from "@/public/formulaScreen/transformer_parr.png";
import powertrs from "@/public/formulaScreen/power_tr.png";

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
      <div className={grid_container}>
        <div className={text_container}>
          <h1 className={h_1}>Ideal Transformer Calculator</h1>
          <p className={paragraph}>
            Our Ideal Transformer Calculator lets you instantly determine the
            primary or secondary voltage of a transformer, as well as the turn
            ratio, using the key parameters Vp, Vs, Np, and Ns. With this
            intuitive tool, you can quickly calculate any variable from the
            others—perfect for students, hobbyists, and electronics engineers.
          </p>

          <p className={paragraph_bar}>
            Acting as a full transformer turn ratio calculator, it provides an
            easy way to find the exact ratio between primary and secondary
            windings. It also serves as a transformer calculator turns, ideal
            for verifying or designing a theoretical transformer before testing
            or simulation.
          </p>
          <p className={paragraph_bar}>
            Whether you need to compute an unknown voltage, validate a circuit
            design, or better understand transformer behavior, this tool works
            as a complete transformer secondary & primairie voltage calculator.
            Streamline your calculations, save time, and enhance your
            understanding of electrical circuits with this essential utility.
          </p>

          <h2 className={h_2}>How does a transformer work?</h2>
          <p>
            A transformer works by transferring electrical energy from one
            circuit to another through a{" "}
            <strong>changing magnetic field</strong>, without any direct
            electrical connection between the windings. When an AC voltage is
            applied to the primary coil, the alternating current creates a
            varying magnetic field in the core. This magnetic field links to the
            secondary coil and induces a voltage according to Faraday&apos;s
            law. The output voltage depends on the <strong>turn ratio</strong>{" "}
            between the primary and secondary: more turns on the secondary
            increase the voltage, while fewer turns reduce it. In this way, a
            transformer can <strong>step up or step down voltage</strong> while
            ideally preserving the same power, making it a fundamental component
            in energy distribution and electrical systems.
          </p>
          <h2 className={h_2}>The Turn Ratio Determines the Output Voltage</h2>
          <p className={paragraph}>
            The output voltage depends on the ratio of the number of turns:
          </p>
          <Image src={trs} alt="" />
          <p className={paragraph}>
            If Ns {">"} Np, the transformer steps up the voltage.
          </p>
          <p className={paragraph}>
            If Ns {"<"} Np, it steps down the voltage.
          </p>
          <h2 className={h_2}>Power Is (Almost) Conserved</h2>
          <p className={paragraph}>In an ideal transformer:</p>
          <Image src={powertrs} alt="" />
          <p className={paragraph}>
            So if voltage goes up, current goes down, and vice versa.
          </p>
        </div>
        <div>
          <div className={calc_wrapper}>
            <h3 className={calc_h_3_title}>Transformer Calculator.</h3>

            <div className="flex flex-col gap-2">
              <Input
                type="number"
                placeholder="Vp"
                value={up}
                onChange={(e) => setUp(e.target.value)}
                className="border p-2 rounded"
                style={{ color }}
              />
              <Input
                type="number"
                placeholder="Vs"
                value={us}
                onChange={(e) => setUs(e.target.value)}
                className="w-full"
                style={{ color }}
              />
              <Input
                type="number"
                placeholder="Np"
                value={np}
                onChange={(e) => setNp(e.target.value)}
                className="w-full"
                style={{ color }}
              />
              <Input
                type="number"
                placeholder="Ns"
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
        </div>{" "}
      </div>
    </>
  );
}
