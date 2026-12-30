"use client";
import { useI18n } from "@/app/i18n/client";
import { rich } from "@/app/i18n/translate";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeftIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import {
  appName,
  calc_h_3_title,
  calc_wrapper,
  grid_container,
  h_1,
  h_2,
  h_3,
  paragraph,
  paragraph2,
  paragraph_bar,
  text_container,
} from "@/app/constKey/constKey";
import FourBandsNumber from "./FourBandsNumber";
import FiveBandsNumber from "./FiveBandsNumber";
import SixBandsNumber from "./SixBandsNumber";
import resistor_table from "@/public/resistor_4_5_6_bands.png";
import Image from "next/image";

const ResistorNumberColor = () => {
  const { t } = useI18n();
  const [selectedBand, setSelectedBand] = useState<number>(0);
  const route = useRouter();
  const renderSelectedComponent = () => {
    switch (selectedBand) {
      case 0:
        return <FourBandsNumber />;
      case 1:
        return <FiveBandsNumber />;
      case 2:
        return <SixBandsNumber />;

      default:
        return null;
    }
  };

  return (
    <div className={grid_container}>
      <div className={text_container}>
        {/* MAIN TITLE - H1 */}
        <h1 className={h_1}>{t("Resistor Color Code Calculator")}</h1>

        {/* INTRODUCTION */}
        <p className={paragraph}>
          {rich(
            t(
              "Instantly find the <0>color code that matches your resistor's value</0> with our calculator. Enter the desired resistance and see the corresponding color bands. The tool supports 3 band, 4 band, 5 band, and 6-band resistors, along with all standard resistor series E6, E12, E24, E48, E96, and E192. A must-have for anyone designing, repairing, or analyzing electronic circuits with precision.",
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
        <p className={paragraph}>
          {rich(
            t(
              "<0>3-band resistors</0> display two significant digits and a multiplier. They're typically used for wide-tolerance applications. Example: 27 kΩ = Red – Violet – Orange",
            ),
            [(c) => <strong>{c}</strong>],
          )}
        </p>

        <h2 className={h_2}>{t("4 Band Resistor Color Code")}</h2>
        <p className={paragraph}>
          {rich(
            t(
              "<0>4-band resistors</0> include a tolerance band for more accurate resistance values. Example: 1,000 Ω ±5% = Brown – Black – Red – Gold",
            ),
            [(c) => <strong>{c}</strong>],
          )}
        </p>

        <h2 className={h_2}>{t("5 Band Resistor Color Code")}</h2>
        <p className={paragraph}>
          {rich(
            t(
              "<0>5-band resistors</0> provide higher accuracy and are commonly used in precision circuits.Example: 10.0 kΩ ±1% = Brown – Black – Black – Red – Brown",
            ),
            [(c) => <strong>{c}</strong>],
          )}
        </p>

        <h2 className={h_2}>{t("6 Band Resistor Color Code")}</h2>
        <p className={paragraph}>
          {rich(
            t(
              "<0>6-band resistors</0> add a sixth band that indicates the <1>temperature coefficient</1>, ideal for temperature-sensitive environments. Example: 68.0 kΩ ±1%, 50 ppm/°C = Blue – Gray – Black – Red – Brown – Red",
            ),
            [(c) => <strong>{c}</strong>, (c) => <strong>{c}</strong>],
          )}
        </p>

        <h2 className={h_2}>
          {t(
            "Understanding Standard Resistor Series (E6, E12, E24, E48, E96, E192)",
          )}
        </h2>
        <p className={paragraph}>
          {rich(
            t(
              "Resistors are not manufactured for every possible value. To standardize production and ensure consistent tolerances, resistor values are grouped into <0>standard series</0>, defined by the <1>IEC 60063</1> standard. Each series (E6, E12, E24, E48, E96, E192) contains a fixed number of values per decade (e.g., between 10 Ω and 100 Ω), spaced <2>logarithmically</2>. The higher the series number, the greater the precision and variety of available resistor values.",
            ),
            [
              (c) => <strong>{c}</strong>,
              (c) => <strong>{c}</strong>,
              (c) => <strong>{c}</strong>,
            ],
          )}
        </p>

        <h2 className={h_2}>{t("Series and Their Typical Tolerances:")}</h2>

        <ul>
          <li>
            {rich(t("<0>E6</0> → 6 values per decade → ±20% tolerance"), [
              (c) => <strong>{c}</strong>,
            ])}
          </li>
          <li>
            {rich(t("<0>E12</0> → 12 values per decade → ±10% tolerance"), [
              (c) => <strong>{c}</strong>,
            ])}
          </li>
          <li>
            {rich(t("<0>E24</0> → 24 values per decade → ±5% tolerance"), [
              (c) => <strong>{c}</strong>,
            ])}
          </li>
          <li>
            {rich(t("<0>E48</0> → 48 values per decade → ±2% tolerance"), [
              (c) => <strong>{c}</strong>,
            ])}
          </li>
          <li>
            {rich(t("<0>E96</0> → 96 values per decade → ±1% tolerance"), [
              (c) => <strong>{c}</strong>,
            ])}
          </li>
          <li>
            {rich(t("<0>E192</0> → 192 values per decade → ±0.5% or better"), [
              (c) => <strong>{c}</strong>,
            ])}
          </li>
        </ul>
      </div>{" "}
      <div>
        <div className={calc_wrapper}>
          <h3 className={calc_h_3_title}>{t("Resistor color from value")}</h3>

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
        </div>{" "}
      </div>
    </div>
  );
};

export default ResistorNumberColor;
