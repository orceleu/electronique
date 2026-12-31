import { useI18n } from "@/app/i18n/client";
import { rich } from "@/app/i18n/translate";
import { Button } from "@/components/ui/button";
import React, { useEffect, useRef, useState } from "react";
import { isResistanceValueValid } from "../resistance-to-color/CkeckResistor";
import { AlertTriangleIcon, CheckCheck } from "lucide-react";

const FourBandsColor: React.FC = () => {
  const { t } = useI18n();
  const [band1, setBand1] = useState<string>("#4C1A0B");
  const [value1, setvalue1] = useState("1");
  const [band2, setBand2] = useState<string>("#0B0303");
  const [value2, setvalue2] = useState("0");
  const [multiplier, setMultiplier] = useState<string>("#FFC107");
  const [multiplierOr, setMultiplierOr] = useState<string>("");
  const [multiplierArgent, setMultiplierArgent] = useState<string>("");
  const [multiplierDetail, setmultiplierDetail] = useState("0000");
  const [valueMult, setvalueMult] = useState("0k");
  const [tolerance, setTolerance] = useState<string>("#B18603");
  const [valueTol, setvalueTol] = useState("+-5%");
  const setValueTolDetail = useRef(5);
  const [isvalid, setIsValid] = useState(true);
  const serie = useRef("E24");
  const [showTolMinMax, setShowTolMinMax] = useState("");
  useEffect(() => {
    let res = `${multiplierArgent}${value1}${multiplierOr}${value2}${multiplierDetail}`;
    let numbFromRes = Number(res);

    setShowTolMinMax(
      `tol max: ${
        (setValueTolDetail.current * numbFromRes) / 100 + numbFromRes
      } Ω \ntol min: ${
        numbFromRes - (setValueTolDetail.current * numbFromRes) / 100
      } Ω `,
    );
    setIsValid(isResistanceValueValid(numbFromRes, serie.current));
  }, [
    band1,
    band2,
    multiplier,
    multiplierArgent,
    multiplierOr,
    setValueTolDetail.current,
  ]);

  return (
    <div className="p-1 bg-gray-100 rounded-md">
      <h2 className="text-xl font-bold mb-4 text-center my-4">
        {t("Four Bands Resistor Calculator")}
      </h2>
      <div className="flex justify-center">
        <div className="flex items-center gap-2">
          <p>
            {rich(t("Series: <0>{current}</0>", { current: serie.current }), [
              (c) => <span className="font-semibold">{c}</span>,
            ])}
          </p>
          <p>{t("Valid:")}</p>{" "}
          <p>
            {isvalid ? (
              <CheckCheck
                className="text-emerald-500"
                onClick={() => {
                  alert(`This is a standard  (${serie.current}) value `);
                }}
              />
            ) : (
              <AlertTriangleIcon
                className="text-yellow-600"
                onClick={() => {
                  alert(`This is a NON standard  (${serie.current}) value `);
                }}
              />
            )}
          </p>
        </div>
      </div>
      <div className="flex justify-center">
        <div className="grid grid-cols-4 gap-5 my-5 w-[300px] border border-gray-500 rounded-md">
          <div
            style={{ backgroundColor: band1 }}
            className=" h-[50px] ml-7  w-3"
          ></div>
          <div
            style={{ backgroundColor: band2 }}
            className=" h-[50px] ml-7 w-3"
          ></div>
          <div
            style={{ backgroundColor: multiplier }}
            className=" h-[50px] ml-7 w-3"
          ></div>
          <div
            style={{ backgroundColor: tolerance }}
            className=" h-[50px] ml-8 w-3"
          ></div>
        </div>
      </div>

      <div className="mt-4 p-4 bg-white border  rounded-md text-center">
        <pre className="text-center text-xl text-gray-700 font-bold my-5 underline">
          {multiplierArgent}
          {value1}
          {multiplierOr}
          {value2}
          {valueMult}Ω {valueTol}
        </pre>
        <pre className="text-center  text-gray-600 font-bold my-5">
          {showTolMinMax}
        </pre>
      </div>

      <div className="grid grid-cols-4 gap-2">
        <div>
          <pre className="text-center my-2 font-bold">{t("1st")}</pre>

          <div className="grid gap-2 h-min">
            <Button
              className="bg-[#4c1a0b]"
              onClick={() => {
                setBand1("#4c1a0b");
                setvalue1("1");
              }}
            >
              1
            </Button>
            <Button
              className="bg-[#F60202]"
              onClick={() => {
                setBand1("#F60202");
                setvalue1("2");
              }}
            >
              2
            </Button>
            <Button
              className="bg-[#FF5722]"
              onClick={() => {
                setBand1("#FF5722");
                setvalue1("3");
              }}
            >
              3
            </Button>
            <Button
              className="bg-[#FFC107]"
              onClick={() => {
                setBand1("#FFC107");
                setvalue1("4");
              }}
            >
              4
            </Button>
            <Button
              className="bg-[#0CF115]"
              onClick={() => {
                setBand1("#0CF115");
                setvalue1("5");
              }}
            >
              5
            </Button>
            <Button
              className="bg-[#0228FA]"
              onClick={() => {
                setBand1("#0228FA");
                setvalue1("6");
              }}
            >
              6
            </Button>
            <Button
              className="bg-[#D703FB]"
              onClick={() => {
                setBand1("#D703FB");
                setvalue1("7");
              }}
            >
              7
            </Button>
            <Button
              className="bg-[#9C9A9A]"
              onClick={() => {
                setBand1("#9C9A9A");
                setvalue1("8");
              }}
            >
              8
            </Button>
            <Button
              variant="outline"
              className="bg-[#FDFBFB]"
              onClick={() => {
                setBand1("#FDFBFB");
                setvalue1("9");
              }}
            >
              9
            </Button>
          </div>
        </div>
        <div>
          <pre className="text-center my-2 font-bold">{t("2nd")}</pre>

          <div className="grid gap-2 h-min">
            <Button
              className="bg-[#0B0303]"
              onClick={() => {
                setBand2("#0B0303");
                setvalue2("0");
              }}
            >
              0
            </Button>
            <Button
              className="bg-[#4C1A0B]"
              onClick={() => {
                setBand2("#4c1a0b");
                setvalue2("1");
              }}
            >
              1
            </Button>
            <Button
              className="bg-[#F60202]"
              onClick={() => {
                setBand2("#F60202");
                setvalue2("2");
              }}
            >
              2
            </Button>
            <Button
              className="bg-[#FF5722]"
              onClick={() => {
                setBand2("#FF5722");
                setvalue2("3");
              }}
            >
              3
            </Button>
            <Button
              className="bg-[#FFC107]"
              onClick={() => {
                setBand2("#FFC107");
                setvalue2("4");
              }}
            >
              4
            </Button>
            <Button
              className="bg-[#0CF115]"
              onClick={() => {
                setBand2("#0CF115");
                setvalue2("5");
              }}
            >
              5
            </Button>
            <Button
              className="bg-[#0228FA]"
              onClick={() => {
                setBand2("#0228FA");
                setvalue2("6");
              }}
            >
              6
            </Button>
            <Button
              className="bg-[#D703FB]"
              onClick={() => {
                setBand2("#D703FB");
                setvalue2("7");
              }}
            >
              7
            </Button>
            <Button
              className="bg-[#9C9A9A]"
              onClick={() => {
                setBand2("#9C9A9A");
                setvalue2("8");
              }}
            >
              8
            </Button>
            <Button
              variant="outline"
              className="bg-[#FDFBFB]"
              onClick={() => {
                setBand2("#FDFBFB");
                setvalue2("9");
              }}
            >
              9
            </Button>
          </div>
        </div>
        <div>
          <pre className="text-center my-2 font-bold  ">{t("Multip")}</pre>

          <div className="grid gap-2 h-min">
            <Button
              className="bg-[#0B0303] "
              onClick={() => {
                setMultiplier("#0B0303");
                setvalueMult("");
                setmultiplierDetail("");
                if (multiplierArgent) {
                  setMultiplierArgent("");
                }
                if (multiplierOr) {
                  setMultiplierOr("");
                }
              }}
            >
              x1
            </Button>
            <Button
              className="bg-[#4C1A0B]"
              onClick={() => {
                setMultiplier("#4C1A0B");
                setvalueMult("0");
                setmultiplierDetail("0");
                if (multiplierOr) {
                  setMultiplierOr("");
                }
                if (multiplierArgent) {
                  setMultiplierArgent("");
                }
              }}
            >
              x10
            </Button>
            <Button
              className="bg-[#F60202]"
              onClick={() => {
                setMultiplier("#F60202");
                setvalueMult("00");
                setmultiplierDetail("00");
                if (multiplierOr) {
                  setMultiplierOr("");
                }
                if (multiplierArgent) {
                  setMultiplierArgent("");
                }
              }}
            >
              x100
            </Button>
            <Button
              className="bg-[#FF5722]"
              onClick={() => {
                setMultiplier("#FF5722");
                setvalueMult("k");
                setmultiplierDetail("000");
                if (multiplierOr) {
                  setMultiplierOr("");
                }
                if (multiplierArgent) {
                  setMultiplierArgent("");
                }
              }}
            >
              x1k
            </Button>
            <Button
              className="bg-[#FFC107]"
              onClick={() => {
                setMultiplier("#FFC107");
                setvalueMult("0k");
                setmultiplierDetail("0000");
                if (multiplierArgent) {
                  setMultiplierOr("");
                }
                if (multiplierOr) {
                  setMultiplierOr("");
                }
              }}
            >
              x10k
            </Button>
            <Button
              className="bg-[#0CF115]"
              onClick={() => {
                setMultiplier("#0CF115");
                setvalueMult("00k");
                setmultiplierDetail("00000");
                if (multiplierOr) {
                  setMultiplierOr("");
                }
                if (multiplierArgent) {
                  setMultiplierArgent("");
                }
              }}
            >
              x100k
            </Button>
            <Button
              className="bg-[#0228FA]"
              onClick={() => {
                setMultiplier("#0228FA");
                setvalueMult("M");
                setmultiplierDetail("000000");
                if (multiplierOr) {
                  setMultiplierOr("");
                }
                if (multiplierArgent) {
                  setMultiplierArgent("");
                }
              }}
            >
              x1M
            </Button>
            <Button
              className="bg-[#D703FB]"
              onClick={() => {
                setMultiplier("#D703FB");
                setvalueMult("0M");
                setmultiplierDetail("0000000");
                if (multiplierArgent) {
                  setMultiplierArgent("");
                }
                if (multiplierOr) {
                  setMultiplierOr("");
                }
              }}
            >
              x10M
            </Button>
            <Button
              className="bg-[#9C9A9A]"
              onClick={() => {
                setMultiplier("#9C9A9A");
                setvalueMult("00M");
                setmultiplierDetail("00000000");
                if (multiplierOr) {
                  setMultiplierOr("");
                }
                if (multiplierArgent) {
                  setMultiplierArgent("");
                }
              }}
            >
              x100M
            </Button>
            <Button
              variant="outline"
              className="bg-[#FDFBFB]"
              onClick={() => {
                setMultiplier("#FDFBFB");
                setvalueMult("G");
                setmultiplierDetail("000000000");
                if (multiplierOr) {
                  setMultiplierOr("");
                }
                if (multiplierArgent) {
                  setMultiplierArgent("");
                }
              }}
            >
              x1G
            </Button>
            <Button
              className="bg-[#B18603]"
              onClick={() => {
                setMultiplier("#B18603");
                setvalueMult("");
                setMultiplierOr(".");
                if (multiplierArgent) {
                  setMultiplierArgent("");
                }
              }}
            >
              x0.1
            </Button>
            <Button
              className="bg-[#9C9A9A]"
              onClick={() => {
                setMultiplier("#9C9A9A");
                setvalueMult("");
                setMultiplierArgent("0.");
                if (multiplierOr) {
                  setMultiplierOr("");
                }
              }}
            >
              x0.01
            </Button>
          </div>
        </div>
        <div>
          <pre className="text-center my-2 font-bold ">{t("Tol")}</pre>

          <div className="grid gap-2 h-min">
            <Button
              className="bg-[#B18603]"
              onClick={() => {
                setTolerance("#B18603");
                setvalueTol("+-5%");
                setValueTolDetail.current = 5;
                serie.current = "E24";
              }}
            >
              +-5%
            </Button>
            <Button
              className="bg-[#8A8989]"
              onClick={() => {
                setTolerance("#8A8989");
                setvalueTol("+-10%");
                setValueTolDetail.current = 10;
                serie.current = "E12";
              }}
            >
              +-10%
            </Button>
            <Button
              onClick={() => {
                setTolerance("");
                setvalueTol("+-20%");
                serie.current = "E6";
                setValueTolDetail.current = 20;
              }}
            >
              +-20%
            </Button>
          </div>
        </div>
      </div>
      <br />
      <br />
      <br />
    </div>
  );
};

export default FourBandsColor;
