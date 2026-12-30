import { useI18n } from "@/app/i18n/client";
import { Button } from "@/components/ui/button";
import React, { useEffect, useRef, useState } from "react";

const SixBandsColor: React.FC = () => {
  const { t } = useI18n();
  const [band1, setBand1] = useState<string>("#4C1A0B");
  const [value1, setvalue1] = useState("1");
  const [band2, setBand2] = useState<string>("#0B0303");
  const [value2, setvalue2] = useState("0");
  const [band3, setBand3] = useState<string>("#0B0303");
  const [value3, setvalue3] = useState("0");
  const [multiplier, setMultiplier] = useState<string>("#FFC107");
  const [multiplierOr, setMultiplierOr] = useState<string>("");
  const [multiplierArgent, setMultiplierArgent] = useState<string>("");
  const [multiplierDetail, setmultiplierDetail] = useState("0000");
  const [valueMult, setvalueMult] = useState("0k");
  const [tolerance, setTolerance] = useState<string>("#B18603");
  const [temp, setTemp] = useState<string>("#4C1A0B");
  const [valueTemp, setValueTemp] = useState<string>("100 ppm/k");
  const [valueTol, setvalueTol] = useState("+-5%");
  const setValueTolDetail = useRef(5);
  const [showTolMinMax, setShowTolMinMax] = useState("");

  useEffect(() => {
    let res = `${value1}${multiplierArgent}${value2}${multiplierOr}${value3}${multiplierDetail}`;
    let numbFromRes = Number(res);

    setShowTolMinMax(
      `tol max: ${
        (setValueTolDetail.current * numbFromRes) / 100 + numbFromRes
      } Ω \ntol min: ${
        numbFromRes - (setValueTolDetail.current * numbFromRes) / 100
      } Ω `,
    );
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
        {t("Six Bands Resistor Calculator")}
      </h2>
      <div className="flex justify-center">
        <div className="grid grid-cols-6 gap-5 my-5 w-[300px] border border-gray-500 rounded-md">
          <div
            style={{ backgroundColor: band1 }}
            className=" h-[50px] ml-5  w-3"
          ></div>
          <div
            style={{ backgroundColor: band2 }}
            className=" h-[50px] ml-3 w-3"
          ></div>
          <div
            style={{ backgroundColor: band3 }}
            className=" h-[50px] ml-3 w-3"
          ></div>
          <div
            style={{ backgroundColor: multiplier }}
            className=" h-[50px] ml-3 w-3"
          ></div>
          <div
            style={{ backgroundColor: tolerance }}
            className=" h-[50px] ml-3 w-3"
          ></div>
          <div
            style={{ backgroundColor: temp }}
            className=" h-[50px] ml-4 w-3"
          ></div>
        </div>
      </div>

      <div className="mt-4 p-4 bg-white border  rounded-md text-center">
        <pre className="text-center text-xl text-gray-700 font-bold my-5 underline">
          {value1}
          {multiplierArgent}
          {value2}
          {multiplierOr}
          {value3}
          {valueMult}Ω {valueTol} {valueTemp}
        </pre>
        <pre className="text-center  text-gray-600 font-bold my-5">
          {showTolMinMax}
        </pre>
      </div>

      <div className="grid grid-cols-6 gap-1">
        <div>
          <pre className="text-center my-2 font-bold">{t("1st")}</pre>

          <div className="grid gap-1 h-min">
            <Button
              className="bg-[#4c1a0b]"
              onClick={() => {
                setBand1("#4c1a0b");
                setvalue1("1");
              }}
              size="sm"
            >
              1
            </Button>
            <Button
              className="bg-[#F60202]"
              onClick={() => {
                setBand1("#F60202");
                setvalue1("2");
              }}
              size="sm"
            >
              2
            </Button>
            <Button
              className="bg-[#FF5722]"
              onClick={() => {
                setBand1("#FF5722");
                setvalue1("3");
              }}
              size="sm"
            >
              3
            </Button>
            <Button
              className="bg-[#FFC107]"
              onClick={() => {
                setBand1("#FFC107");
                setvalue1("4");
              }}
              size="sm"
            >
              4
            </Button>
            <Button
              className="bg-[#0CF115]"
              onClick={() => {
                setBand1("#0CF115");
                setvalue1("5");
              }}
              size="sm"
            >
              5
            </Button>
            <Button
              className="bg-[#0228FA]"
              onClick={() => {
                setBand1("#0228FA");
                setvalue1("6");
              }}
              size="sm"
            >
              6
            </Button>
            <Button
              className="bg-[#D703FB]"
              onClick={() => {
                setBand1("#D703FB");
                setvalue1("7");
              }}
              size="sm"
            >
              7
            </Button>
            <Button
              className="bg-[#9C9A9A]"
              onClick={() => {
                setBand1("#9C9A9A");
                setvalue1("8");
              }}
              size="sm"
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
              size="sm"
            >
              9
            </Button>
          </div>
        </div>
        <div>
          <pre className="text-center my-2 font-bold">{t("2nd")}</pre>

          <div className="grid gap-1 h-min">
            <Button
              className="bg-[#0B0303]"
              onClick={() => {
                setBand2("#0B0303");
                setvalue2("0");
              }}
              size="sm"
            >
              0
            </Button>
            <Button
              className="bg-[#4C1A0B]"
              onClick={() => {
                setBand2("#4c1a0b");
                setvalue2("1");
              }}
              size="sm"
            >
              1
            </Button>
            <Button
              className="bg-[#F60202]"
              onClick={() => {
                setBand2("#F60202");
                setvalue2("2");
              }}
              size="sm"
            >
              2
            </Button>
            <Button
              className="bg-[#FF5722]"
              onClick={() => {
                setBand2("#FF5722");
                setvalue2("3");
              }}
              size="sm"
            >
              3
            </Button>
            <Button
              className="bg-[#FFC107]"
              onClick={() => {
                setBand2("#FFC107");
                setvalue2("4");
              }}
              size="sm"
            >
              4
            </Button>
            <Button
              className="bg-[#0CF115]"
              onClick={() => {
                setBand2("#0CF115");
                setvalue2("5");
              }}
              size="sm"
            >
              5
            </Button>
            <Button
              className="bg-[#0228FA]"
              onClick={() => {
                setBand2("#0228FA");
                setvalue2("6");
              }}
              size="sm"
            >
              6
            </Button>
            <Button
              className="bg-[#D703FB]"
              onClick={() => {
                setBand2("#D703FB");
                setvalue2("7");
              }}
              size="sm"
            >
              7
            </Button>
            <Button
              className="bg-[#9C9A9A]"
              onClick={() => {
                setBand2("#9C9A9A");
                setvalue2("8");
              }}
              size="sm"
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
              size="sm"
            >
              9
            </Button>
          </div>
        </div>
        <div>
          <pre className="text-center my-2 font-bold">{t("3rd")}</pre>

          <div className="grid gap-1 h-min">
            <Button
              className="bg-[#0B0303]"
              onClick={() => {
                setBand3("#0B0303");
                setvalue3("0");
              }}
              size="sm"
            >
              0
            </Button>
            <Button
              className="bg-[#4C1A0B]"
              onClick={() => {
                setBand3("#4c1a0b");
                setvalue3("1");
              }}
              size="sm"
            >
              1
            </Button>
            <Button
              className="bg-[#F60202]"
              onClick={() => {
                setBand3("#F60202");
                setvalue3("2");
              }}
              size="sm"
            >
              2
            </Button>
            <Button
              className="bg-[#FF5722]"
              onClick={() => {
                setBand3("#FF5722");
                setvalue3("3");
              }}
              size="sm"
            >
              3
            </Button>
            <Button
              className="bg-[#FFC107]"
              onClick={() => {
                setBand3("#FFC107");
                setvalue3("4");
              }}
              size="sm"
            >
              4
            </Button>
            <Button
              className="bg-[#0CF115]"
              onClick={() => {
                setBand3("#0CF115");
                setvalue3("5");
              }}
              size="sm"
            >
              5
            </Button>
            <Button
              className="bg-[#0228FA]"
              onClick={() => {
                setBand3("#0228FA");
                setvalue3("6");
              }}
              size="sm"
            >
              6
            </Button>
            <Button
              className="bg-[#D703FB]"
              onClick={() => {
                setBand3("#D703FB");
                setvalue3("7");
              }}
              size="sm"
            >
              7
            </Button>
            <Button
              className="bg-[#9C9A9A]"
              onClick={() => {
                setBand3("#9C9A9A");
                setvalue3("8");
              }}
              size="sm"
            >
              8
            </Button>
            <Button
              variant="outline"
              className="bg-[#FDFBFB]"
              onClick={() => {
                setBand3("#FDFBFB");
                setvalue3("9");
              }}
              size="sm"
            >
              9
            </Button>
          </div>
        </div>
        <div>
          <pre className="text-center my-2 font-bold  ">{t("Multip")}</pre>

          <div className="grid gap-1 h-min">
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
              size="sm"
            ></Button>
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
              size="sm"
            ></Button>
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
              size="sm"
            ></Button>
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
              size="sm"
            ></Button>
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
              size="sm"
            ></Button>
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
              size="sm"
            ></Button>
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
              size="sm"
            ></Button>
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
              size="sm"
            ></Button>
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
              size="sm"
            ></Button>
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
              size="sm"
            ></Button>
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
              size="sm"
            ></Button>
            <Button
              className="bg-[#9C9A9A]"
              onClick={() => {
                setMultiplier("#9C9A9A");
                setvalueMult("");
                setMultiplierArgent(".");
                if (multiplierOr) {
                  setMultiplierOr("");
                }
              }}
              size="sm"
            ></Button>
          </div>
        </div>
        <div>
          <pre className="text-center my-2 font-bold ">{t("Tol%")}</pre>

          <div className="grid gap-1 h-min">
            <Button
              className="bg-[#B18603]"
              onClick={() => {
                setTolerance("#B18603");
                setvalueTol("+-5%");
                setValueTolDetail.current = 5;
              }}
              size="sm"
            ></Button>
            <Button
              className="bg-[#8A8989]"
              onClick={() => {
                setTolerance("#8A8989");
                setvalueTol("+-10%");
                setValueTolDetail.current = 10;
              }}
              size="sm"
            ></Button>
            <Button
              className="bg-[#4C1A0B]"
              onClick={() => {
                setTolerance("#4C1A0B");
                setvalueTol("+-1%");
                setValueTolDetail.current = 1;
              }}
              size="sm"
            ></Button>
            <Button
              className="bg-[#F60202]"
              onClick={() => {
                setTolerance("#F60202");
                setvalueTol("+-2%");
                setValueTolDetail.current = 2;
              }}
              size="sm"
            ></Button>
            <Button
              className="bg-[#0CF115]"
              onClick={() => {
                setTolerance("#0CF115");
                setvalueTol("+-0.5%");
                setValueTolDetail.current = 0.5;
              }}
              size="sm"
            ></Button>
            <Button
              className="bg-[#0228FA]"
              onClick={() => {
                setTolerance("#0228FA");
                setvalueTol("+-0.25%");
                setValueTolDetail.current = 0.25;
              }}
              size="sm"
            ></Button>

            <Button
              className="bg-[#D703FB]"
              onClick={() => {
                setTolerance("#D703FB");
                setvalueTol("+-0.1%");
                setValueTolDetail.current = 0.1;
              }}
              size="sm"
            ></Button>
          </div>
        </div>
        <div>
          <pre className="text-center my-2 font-bold  ">{t("Temp")}</pre>

          <div className="grid gap-1 h-min">
            <Button
              className="bg-[#0B0303] "
              onClick={() => {
                setTemp("#0B0303");
                setValueTemp("250 ppm/k");
              }}
              size="sm"
            ></Button>
            <Button
              className="bg-[#4C1A0B]"
              onClick={() => {
                setTemp("#4C1A0B");
                setValueTemp("100 ppm/k");
              }}
              size="sm"
            ></Button>
            <Button
              className="bg-[#F60202]"
              onClick={() => {
                setTemp("#F60202");
                setValueTemp("50 ppm/k");
              }}
              size="sm"
            ></Button>
            <Button
              className="bg-[#FF5722]"
              onClick={() => {
                setTemp("#FF5722");
                setValueTemp("15 ppm/k");
              }}
              size="sm"
            ></Button>
            <Button
              className="bg-[#FFC107]"
              onClick={() => {
                setTemp("#FFC107");
                setValueTemp("25 ppm/k");
              }}
              size="sm"
            ></Button>
            <Button
              className="bg-[#0CF115]"
              onClick={() => {
                setTemp("#0CF115");
                setValueTemp("20 ppm/k");
              }}
              size="sm"
            ></Button>
            <Button
              className="bg-[#0228FA]"
              onClick={() => {
                setTemp("#0228FA");
                setValueTemp("10 ppm/k");
              }}
              size="sm"
            ></Button>
            <Button
              className="bg-[#D703FB]"
              onClick={() => {
                setTemp("#D703FB");
                setValueTemp("5 ppm/k");
              }}
              size="sm"
            ></Button>
            <Button
              className="bg-[#9C9A9A]"
              onClick={() => {
                setTemp("#9C9A9A");
                setValueTemp("1 ppm/k");
              }}
              size="sm"
            ></Button>
          </div>
        </div>
      </div>
      <br />
      <br />
      <br />
    </div>
  );
};

export default SixBandsColor;
