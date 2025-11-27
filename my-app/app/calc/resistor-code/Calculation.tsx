"use client";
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
import AutoPromotion from "@/app/clientComponent/autoPromotion";
export default function Calculation() {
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
          <h1 className={h_1}>Resistor color code calculator</h1>

          <p className={paragraph}>
            Quickly identify the <strong>value of your resistors</strong> with
            our color code calculator. This tool helps you decode the colored
            bands printed on resistors to determine their exact value,
            tolerance, and temperature coefficient for 3 band, 4 band , 5 band ,
            and 6 band resistors. Perfect for students, technicians, and
            electronics enthusiasts.
          </p>

          <Image
            src={resistor_table}
            alt="resistor color code table"
            className="my-5"
          />

          <h2 className={h_2}>3 Band Resistor Color Code</h2>

          <p className={paragraph_bar}>
            <strong>3-band resistors</strong> are the simplest type: the first
            two bands represent the significant digits, and the third band
            represents the multiplier. Example: Red – Violet – Orange = 27 ×
            1,000 = 27 kΩ
          </p>
          <h2 className={h_2}>4 Band Resistor Color Code</h2>
          <p className={paragraph_bar}>
            {" "}
            <strong>4 band resistors</strong> include a fourth band that
            indicates the tolerance, allowing for a more accurate measurement of
            the actual resistance value. Example: Brown – Black – Red – Gold =
            1,000 Ω ±5%
          </p>
          <h2 className={h_2}> 5 Band Resistor Color Code</h2>
          <p className={paragraph_bar}>
            {" "}
            5 band resistors are commonly used in precision circuits. The first
            three bands represent the significant digits, the fourth is the
            multiplier, and the fifth shows the tolerance. Example: Brown –
            Black – Black – Red – Brown = 10.0 kΩ ±1%
          </p>
          <h2 className={h_2}>6 Band Resistor Color Code</h2>
          <p className={paragraph_bar}>
            {" "}
            <strong>6 band resistors</strong> provide the{" "}
            <strong>highest precision</strong>. In addition to the first five
            bands (value and tolerance), the sixth band represents the{" "}
            <strong>temperature coefficient</strong>, useful for
            temperature-sensitive applications. Example: Blue – Gray – Black –
            Red – Brown – Red = 68.0 kΩ ±1%, 50 ppm/°C
          </p>

          <AutoPromotion />
        </div>

        <div>
          <div className={calc_wrapper}>
            <h3 className={calc_h_3_title}>Resistor value from color .</h3>

            <select
              className="border p-2 rounded"
              value={selectedBand}
              onChange={(e) => setSelectedBand(Number(e.target.value))}
            >
              <option value={0}>3/4 Bands</option>
              <option value={1}>5 Bands</option>
              <option value={2}>6 Bands</option>
            </select>
            <div className="mt-4 border p-1 rounded-md shadow md">
              {renderSelectedComponent()}
            </div>
            <p className="text-gray-500">LEGEND::</p>
            <ul className="text-sm text-gray-400">
              <li>1st - Resistor 1 band</li>
              <li>2nd - Resistor 2 band</li>
              <li>3rd - Resistor 3 band</li>
              <li>Multip - Multiplier</li>
              <li>Tol - Tolerance</li>
              <li>temp - Temperature coefficient per Degree Celcius</li>
              <li>ppm - Part per million</li>
            </ul>
          </div>{" "}
        </div>
      </div>
    </>
  );
}
