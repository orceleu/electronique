"use client";
import { useI18n } from "@/app/i18n/client";
import { rich } from "@/app/i18n/translate";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import FourBandsColor from "./FourBandsColor";
import FiveBandsColor from "./FiveBandsColor";
import SixBandsColor from "./SixBandsColor";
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
import Image from "next/image";
import resistor_table from "@/public/resistor_4_5_6_bands.png";
export default function Calculation() {
  const { t } = useI18n();
  const [selectedBand, setSelectedBand] = useState<number>(0);
  const renderSelectedComponent = () => {
    switch (selectedBand) {
      case 0:
        return <FourBandsColor />;
      case 1:
        return <FiveBandsColor />;
      case 2:
        return <SixBandsColor />;

      default:
        return null;
    }
  };

  return (
    <>
      <div className={grid_container}>
        <div className={text_container}>
          <h1 className={h_1}>{t("Resistor Color Code Calculator")}</h1>

          <p className={paragraph}>
            {rich(
              t(
                "Quickly identify the <0>value of your resistors</0> with our color code calculator. This tool helps you decode the colored bands printed on resistors to determine their exact value, tolerance, and temperature coefficient for 3 band, 4 band , 5 band , and 6 band resistors. Perfect for students, technicians, and electronics enthusiasts.",
              ),
              [(c) => <strong>{c}</strong>],
            )}
          </p>

          <Image
            src={resistor_table}
            alt={t("Resistor color code table")}
            className="my-5"
          />

          <h2 className={h_2}>{t("3 Band Resistor Color Code")}</h2>

          <p className={paragraph_bar}>
            {rich(
              t(
                "<0>3-band resistors</0> are the simplest type: the first two bands represent the significant digits, and the third band represents the multiplier. Example: Red – Violet – Orange = 27 × 1,000 = 27 kΩ",
              ),
              [(c) => <strong>{c}</strong>],
            )}
          </p>
          <h2 className={h_2}>{t("4 Band Resistor Color Code")}</h2>
          <p className={paragraph_bar}>
            {rich(
              t(
                "<0>4 band resistors</0> include a fourth band that indicates the tolerance, allowing for a more accurate measurement of the actual resistance value. Example: Brown – Black – Red – Gold = 1,000 Ω ±5%",
              ),
              [(c) => <strong>{c}</strong>],
            )}
          </p>
          <h2 className={h_2}> {t("5 Band Resistor Color Code")}</h2>
          <p className={paragraph_bar}>
            {" "}
            {t(
              "5 band resistors are commonly used in precision circuits. The first three bands represent the significant digits, the fourth is the multiplier, and the fifth shows the tolerance. Example: Brown – Black – Black – Red – Brown = 10.0 kΩ ±1%",
            )}
          </p>
          <h2 className={h_2}>{t("6 Band Resistor Color Code")}</h2>
          <p className={paragraph_bar}>
            {rich(
              t(
                "<0>6 band resistors</0> provide the <1>highest precision</1>. In addition to the first five bands (value and tolerance), the sixth band represents the <2>temperature coefficient</2>, useful for temperature-sensitive applications. Example: Blue – Gray – Black – Red – Brown – Red = 68.0 kΩ ±1%, 50 ppm/°C",
              ),
              [
                (c) => <strong>{c}</strong>,
                (c) => <strong>{c}</strong>,
                (c) => <strong>{c}</strong>,
              ],
            )}
          </p>
        </div>

        <div>
          <div className={calc_wrapper}>
            <h3 className={calc_h_3_title}>{t("Resistor value from color")}</h3>

            <select
              className="border p-2 rounded"
              value={selectedBand}
              onChange={(e) => setSelectedBand(Number(e.target.value))}
            >
              <option value={0}>{t("3/4 Bands")}</option>
              <option value={1}>{t("5 Bands")}</option>
              <option value={2}>{t("6 Bands")}</option>
            </select>
            <div className="mt-4 border p-1 rounded-md shadow md">
              {renderSelectedComponent()}
            </div>
            <p className="text-gray-500">{t("LEGEND:")}</p>
            <ul className="text-sm text-gray-400">
              <li>{t("1st - Resistor 1 band")}</li>
              <li>{t("2nd - Resistor 2 band")}</li>
              <li>{t("3rd - Resistor 3 band")}</li>
              <li>{t("Multip - Multiplier")}</li>
              <li>{t("Tol - Tolerance")}</li>
              <li>{t("Temp - Temperature coefficient per degree Celsius")}</li>
              <li>{t("ppm - Part per million")}</li>
            </ul>
          </div>{" "}
        </div>
      </div>
    </>
  );
}
