import { useI18n } from "@/app/i18n/client";
import { rich } from "@/app/i18n/translate";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AlertTriangleIcon, CheckCheck } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { isResistanceValueValid } from "./CkeckResistor";

export default function FourBandsNumber() {
  const { t } = useI18n();
  const [band1, setBand1] = useState<string>("#4C1A0B");
  const [value1, setvalue1] = useState("Brown");
  const [band2, setBand2] = useState<string>("#0B0303");
  const [value2, setvalue2] = useState("Black");

  const [multiplier, setMultiplier] = useState<string>("#FFC107");
  const [multiplierV, setMultiplierV] = useState<string>("Yellow");

  const [tolerance, setTolerance] = useState<string>("#B18603");
  const [toleranceV, setToleranceV] = useState<string>("Gold");

  const [value, setValue] = useState("100");
  const [convertValue, setConvertValue] = useState("kΩ");
  const [isValid, setIsvalid] = useState(true);
  const [serie, setSerie] = useState("E24");
  const setNumberOfZero = useRef("");
  const processValue = () => {
    let stringValue = convertToOhms(Number(value), convertValue).toString();
    setIsvalid(isResistanceValueValid(Number(stringValue), serie));
    console.log(`${stringValue[1] == undefined ? "a" : stringValue[1]}`);
    correspondantValue(stringValue[0], 1);
    correspondantValue(
      `${stringValue[1] == undefined ? "a" : stringValue[1]}`,
      2,
    );
    correspondantValue(stringValue.slice(2, 9), 3);
    if (convertToOhms(Number(value), convertValue).toString().length == 1) {
      setMultiplier("#B18603");
      setMultiplierV("Gold");
      setBand2("#0B0303");
    } else if (
      convertToOhms(Number(value), convertValue).toString().length >= 3 &&
      convertToOhms(Number(value), convertValue).toString().includes(".")
    ) {
      correspondantValue(stringValue[2], 2);
      setMultiplier("#B18603");
      setMultiplierV("Gold");
    }

    if (convertToOhms(Number(value), convertValue) < 1) {
      correspondantValue(stringValue[2], 1);
      correspondantValue(stringValue[3], 2);
      setMultiplier("#8A8989");
      setMultiplierV("Silver");
    }
  };

  useEffect(() => {
    processValue();
  }, [tolerance, serie]);
  const changeTol = (value: any) => {
    switch (value) {
      case "Gold":
        setTolerance("#B18603");
        setSerie("E24");
        break;
      case "Silver":
        setTolerance("#9C9A9A");
        setSerie("E12");
        break;
      case "None":
        setTolerance("");
        setSerie("E6");
        break;

      default:
        break;
    }
  };
  const colorTable = [
    "Black",
    "Brown",
    "Red",
    "Orange",
    "Yellow",
    "Green",
    "Blue",
    "Violet",
    "Gray",
    "White",
  ];

  const correspondantValue = (val: string, band: number) => {
    switch (band) {
      case 1:
        {
          switch (val) {
            case "1":
              setBand1("#4C1A0B");
              setvalue1(colorTable[1]);

              break;
            case "2":
              setBand1("#F60202");
              setvalue1(colorTable[2]);

              break;
            case "3":
              setBand1("#FF5722");
              setvalue1(colorTable[3]);

              break;
            case "4":
              setBand1("#FFC107");
              setvalue1(colorTable[4]);
              break;
            case "5":
              setBand1("#0CF115");
              setvalue1(colorTable[5]);
              break;
            case "6":
              setBand1("#0228FA");
              setvalue1(colorTable[6]);
              break;
            case "7":
              setBand1("#D703FB");
              setvalue1(colorTable[7]);
              break;
            case "8":
              setBand1("#9C9A9A");
              setvalue1(colorTable[8]);
              break;
            case "9":
              setBand1("#FDFBFB");
              setvalue1(colorTable[9]);
              break;

            default:
              break;
          }
        }
        break;
      case 2:
        {
          switch (val) {
            case "":
              setBand2("#0B0303");
              setvalue2(colorTable[0]);
              break;
            case "0":
              setBand2("#0B0303");
              setvalue2(colorTable[0]);
              break;
            case "1":
              setBand2("#4C1A0B");
              setvalue2(colorTable[1]);
              break;
            case "2":
              setBand2("#F60202");
              setvalue2(colorTable[2]);
              break;
            case "3":
              setBand2("#FF5722");
              setvalue2(colorTable[3]);
              break;
            case "4":
              setBand2("#FFC107");
              setvalue2(colorTable[4]);
              break;
            case "5":
              setBand2("#0CF115");
              setvalue2(colorTable[5]);
              break;
            case "6":
              setBand2("#0228FA");
              setvalue2(colorTable[6]);
              break;
            case "7":
              setBand2("#D703FB");
              setvalue2(colorTable[7]);
              break;
            case "8":
              setBand2("#9C9A9A");
              setvalue2(colorTable[8]);
              break;
            case "9":
              setBand2("#FDFBFB");
              setvalue2(colorTable[0]);
              break;

            default:
              break;
          }
        }

        break;
      case 3: {
        switch (val) {
          case "":
            setMultiplier("#0B0303");
            setMultiplierV(colorTable[0]);
            break;
          case "0":
            setMultiplier("#4C1A0B");
            setMultiplierV(colorTable[1]);

            break;
          case "00":
            setMultiplier("#F60202");
            setMultiplierV(colorTable[2]);

            break;
          case "000":
            setMultiplier("#FF5722");
            setMultiplierV(colorTable[3]);

            break;
          case "0000":
            setMultiplier("#FFC107");
            setMultiplierV(colorTable[4]);

            break;
          case "00000":
            setMultiplier("#0CF115");
            setMultiplierV(colorTable[5]);

            break;
          case "000000":
            setMultiplier("#0228FA");
            setMultiplierV(colorTable[6]);

            break;
          case "0000000":
            setMultiplier("#D703FB");
            setMultiplierV(colorTable[7]);

            break;
          case "00000000":
            setMultiplier("#9C9A9A");
            setMultiplierV(colorTable[8]);
            break;
          case "000000000":
            setMultiplier("#FDFBFB");
            setMultiplierV(colorTable[9]);

            break;

          default:
            {
              if (!value.includes("."))
                switch (
                  convertToOhms(Number(value), convertValue).toString().length
                ) {
                  case 3:
                    setNumberOfZero.current = "0";
                    setMultiplier("#4C1A0B");
                    break;
                  case 4:
                    setNumberOfZero.current = "00";
                    setMultiplier("#F60202");
                    break;
                  case 5:
                    setNumberOfZero.current = "000";
                    setMultiplier("#FF5722");
                    break;
                  case 6:
                    setNumberOfZero.current = "0000";
                    setMultiplier("#FFC107");
                    break;
                  case 7:
                    setNumberOfZero.current = "00000";
                    setMultiplier("#0CF115");
                    break;
                  case 8:
                    setNumberOfZero.current = "000000";
                    setMultiplier("#0228FA");

                    break;
                  case 9:
                    setNumberOfZero.current = "0000000";
                    setMultiplier("#D703FB");
                    break;

                  default:
                    break;
                }
              console.log(
                `resistor not found: the closest value is ${value[0]}${value[1]}${setNumberOfZero.current} ohms`,
              );
            }

            break;
        }
      }

      default:
        break;
    }
  };

  const convertToOhms = (value: number, unit: string) => {
    switch (unit) {
      case "kΩ":
        return value * 1_000;
      case "MΩ":
        return value * 1_000_000;
      case "GΩ":
        return value * 1_000_000_000;
      default:
        return value;
    }
  };
  return (
    <div className="p-1 rounded-md">
      <div className="flex justify-center">
        <div className="flex items-center gap-2">
          <p>
            {rich(t("Series: <0>{serie}</0>", { serie }), [
              (c) => <span className="font-semibold">{c}</span>,
            ])}
          </p>
          <p>{t("Valid:")}</p>{" "}
          <p>
            {isValid ? (
              <CheckCheck
                className="text-emerald-500"
                onClick={() => {
                  alert(`This is a standard  (${serie}) value `);
                }}
              />
            ) : (
              <AlertTriangleIcon
                className="text-yellow-600"
                onClick={() => {
                  alert(`This is a NON standard  (${serie}) value `);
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
        <pre className="text-center text-sm text-gray-700 font-bold my-5 underline">
          <span className="mx-3">{value1}</span>
          <span className="mx-3"> {value2}</span>
          <span className="mx-3"> {multiplierV}</span>
          <span className="mx-3">{toleranceV}</span>
        </pre>
      </div>
      <div className="flex items-center gap-2 w-full my-3">
        <Input
          type="number"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
          }}
          placeholder={t("Enter resistance value...")}
        />

        <select
          value={convertValue}
          onChange={(e) => {
            setConvertValue(e.target.value);
          }}
          className="border p-2 "
        >
          <option value="Ω">Ω</option>
          <option value="kΩ">kΩ</option>
          <option value="MΩ">MΩ</option>
          <option value="GΩ">GΩ</option>
        </select>
        <select
          value={toleranceV}
          onChange={(e) => {
            setToleranceV(e.target.value);
            changeTol(e.target.value);
          }}
          className="border p-2 "
        >
          <option value="Gold">+-5%</option>
          <option value="Silver">+-10%</option>
          <option value="None">+-20%</option>
        </select>
      </div>

      <Button className="my-5 w-full bg-gray-600" onClick={processValue}>
        {t("Find")}
      </Button>
      <Button className="w-full bg-red-600" onClick={() => setValue("")}>
        {t("Clear")}
      </Button>
    </div>
  );
}
