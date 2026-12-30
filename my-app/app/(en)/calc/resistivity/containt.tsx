"use client";
import { useI18n } from "@/app/i18n/client";
import { msg, rich } from "@/app/i18n/translate";
import {
  calc_h_3_title,
  calc_wrapper,
  grid_container,
  h_1,
  h_2,
  paragraph,
  paragraph_bar,
  text_container,
} from "@/app/constKey/constKey";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeftIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import resistivityimg from "@/public/resistivite.png";
import Image from "next/image";
const materials = [
  { name: msg("Silver"), resistivity: 0.0000000159 },
  { name: msg("Copper"), resistivity: 0.0000000168 },
  { name: msg("Gold"), resistivity: 0.0000000172 },
  { name: msg("Aluminium"), resistivity: 0.0000000244 },
  { name: msg("Calcium"), resistivity: 0.0000000282 },
  { name: msg("Tungsten"), resistivity: 0.0000000336 },
  { name: msg("Zinc"), resistivity: 0.000000056 },
  { name: msg("Nickel"), resistivity: 0.000000059 },
  { name: msg("Lithium"), resistivity: 0.0000000699 },
  { name: msg("Iron"), resistivity: 0.0000000928 },
  { name: msg("Platinum"), resistivity: 0.0000001 },
  { name: msg("Tin"), resistivity: 0.000000106 },
];

const lengthUnits = ["cm", "dm", "m", "dam", "hm", "km"];
const sectionUnits = ["mm", "cm", "dm"];
const lengthConversions = [0.01, 0.1, 1, 10, 100, 1000];
const sectionConversions = [0.001, 0.01, 0.1];

export default function ResistivityCalculator() {
  const { t } = useI18n();
  const [materialIndex, setMaterialIndex] = useState(1);
  const [length, setLength] = useState("");
  const [section, setSection] = useState("");
  const [lengthUnitIndex, setLengthUnitIndex] = useState(2);
  const [sectionUnitIndex, setSectionUnitIndex] = useState(0);
  const [result, setResult] = useState<string | null>(null);
  const route = useRouter();
  const computeResistivity = () => {
    if (!length || !section) return;
    try {
      const resistivity = materials[materialIndex].resistivity;
      const convertedLength =
        parseFloat(length) * lengthConversions[lengthUnitIndex];
      const convertedSection =
        parseFloat(section) * sectionConversions[sectionUnitIndex];
      const s = 0.785 * Math.pow(convertedSection, 2);
      const resistance = resistivity * (convertedLength / s);
      setResult(`${resistance.toFixed(6)} Ω`);
    } catch (e) {
      setResult(`error:${e}`);
    }
  };

  return (
    <>
      <div className={grid_container}>
        <div className={text_container}>
          <h1 className={h_1}>{t("Resistivity Calculator")}</h1>
          <p className={paragraph}>
            {rich(
              t(
                "Use our <0>Resistivity Calculator</0> to determine the electrical resistivity of various materials quickly and accurately. Enter the <1>material type</1>, <2>length</2>, and <3>diameter</3> of the conductor, and the tool will calculate its <4>resistance</4> or intrinsic <5>resistivity</5>. Perfect for electrical engineers, students, and hobbyists working on wiring, circuit design, or material analysis.",
              ),
              [
                (c) => <strong>{c}</strong>,
                (c) => <strong>{c}</strong>,
                (c) => <strong>{c}</strong>,
                (c) => <strong>{c}</strong>,
                (c) => <strong>{c}</strong>,
                (c) => <strong>{c}</strong>,
              ],
            )}
          </p>

          <h2 className={h_2}>{t("How Resistivity Works")}</h2>
          <p className={paragraph_bar}>
            {rich(
              t(
                "The <0>resistivity (ρ)</0> of a material measures how strongly it opposes the flow of electric current. The resistance of a uniform conductor is calculated using: <1>R = ρ × (L / A)</1> where <2>L</2> is the conductor length and <3>A</3> its cross-sectional area (based on diameter). Knowing resistivity helps in choosing the right materials for wiring, power delivery, and electronic components.",
              ),
              [
                (c) => <strong>{c}</strong>,
                (c) => <strong>{c}</strong>,
                (c) => <strong>{c}</strong>,
                (c) => <strong>{c}</strong>,
              ],
            )}
          </p>

          <h2 className={h_2}>{t("Material Selection")}</h2>
          <p className={paragraph_bar}>
            {rich(
              t(
                "Different materials have characteristic resistivities. For example, <0>copper</0> and <1>aluminum</1> are highly conductive, while <2>nichrome</2> and <3>steel</3> are more resistive. Our calculator automatically adjusts calculations based on the selected material, ensuring accurate results for practical applications.",
              ),
              [
                (c) => <strong>{c}</strong>,
                (c) => <strong>{c}</strong>,
                (c) => <strong>{c}</strong>,
                (c) => <strong>{c}</strong>,
              ],
            )}
          </p>
        </div>

        <div>
          <div className={calc_wrapper}>
            <h3 className={calc_h_3_title}>
              {t("Conductor Resistance Calculator")}
            </h3>

            <div>
              <label className="block font-medium">
                {t("Conductor material:")}
              </label>
              <select
                className="w-full p-2 border rounded"
                value={materialIndex}
                onChange={(e) => setMaterialIndex(parseInt(e.target.value))}
              >
                {materials.map((mat, index) => (
                  <option key={mat.name} value={index}>
                    {t(mat.name)}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-medium">{t("Length:")}</label>
              <div className="flex space-x-2">
                <Input
                  type="number"
                  className="flex-1 p-2 border rounded"
                  value={length}
                  onChange={(e) => setLength(e.target.value)}
                />
                <select
                  className="p-2 border rounded"
                  value={lengthUnitIndex}
                  onChange={(e) => setLengthUnitIndex(parseInt(e.target.value))}
                >
                  {lengthUnits.map((unit, index) => (
                    <option key={unit} value={index}>
                      {unit}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className="block font-medium">{t("Diameter:")}</label>
              <div className="flex space-x-2">
                <Input
                  type="number"
                  className="flex-1 p-2 border rounded"
                  value={section}
                  onChange={(e) => setSection(e.target.value)}
                />
                <select
                  className="p-2 border rounded"
                  value={sectionUnitIndex}
                  onChange={(e) =>
                    setSectionUnitIndex(parseInt(e.target.value))
                  }
                >
                  {sectionUnits.map((unit, index) => (
                    <option key={unit} value={index}>
                      {unit}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <Button
              className="w-full bg-gray-600 text-white my-8 "
              onClick={computeResistivity}
            >
              {t("Compute")}
            </Button>
            <Button
              className="w-full bg-red-500 text-white py-2 rounded hover:bg-gray-600"
              onClick={() => {
                setLength("");
                setSection("");
                setResult(null);
              }}
            >
              {t("Reset")}
            </Button>
            <div className="my-4 p-4 bg-white border rounded-md text-center">
              <pre className="text-center text-lg font-bold">
                {result || "-"}
              </pre>
            </div>
            <Image src={resistivityimg} alt="" className="rounded-md my-3" />
          </div>
        </div>
      </div>
    </>
  );
}
