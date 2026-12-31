"use client";
import { useI18n } from "@/app/i18n/client";
import { rich } from "@/app/i18n/translate";
import { useState } from "react";
import LC from "./LC";
import RC from "./RC";
import RL from "./RL";
import RCBandPass from "./RCbandPass";
import LCBandPass from "./LCBandPass";
import ActiveLowPassFilter from "./RCActif";
import {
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

const FilterSelector = () => {
  const { t } = useI18n();
  const [selectedFilter, setSelectedFilter] = useState<string>("LC");
  const filters = [
    { value: "LC", label: t("LC Filter") },
    { value: "RC", label: t("RC Filter") },
    { value: "RL", label: t("RL Filter") },
    { value: "RC band pass", label: t("RC Band-Pass Filter") },
    { value: "LC band pass", label: t("LC Band-Pass Filter") },
    {
      value: "Active low pass",
      label: t("Active Low-Pass Filter"),
    },
  ];

  return (
    <>
      <div className={grid_container}>
        <div className={text_container}>
          {/* MAIN TITLE - H1 */}
          <h1 className={h_1}>{t("Electronic Filter Calculators")}</h1>

          {/* INTRODUCTION */}
          <p className={paragraph}>
            {rich(
              t(
                "Our platform offers a comprehensive set of tools, centered on the <0>bandpass filter calculator</0>, essential for designing and analyzing electronic filtering circuits.",
              ),
              [(c) => <strong>{c}</strong>],
            )}
          </p>

          <p className={paragraph2}>
            {rich(
              t(
                "This multifunctional tool also includes evaluation functions for the following common filtering architectures: <0>RC filter</0>, <1>RL filter</1>, <2>LC filter</2>, and <3>active low pass filter</3>. The <4>LC bandpass filter</4> is one of the types of filters for which our calculator is optimized.",
              ),
              [
                (c) => <strong>{c}</strong>,
                (c) => <strong>{c}</strong>,
                (c) => <strong>{c}</strong>,
                (c) => <strong>{c}</strong>,
                (c) => <strong>{c}</strong>,
              ],
            )}
          </p>

          <h2 className={h_2}>{t("The Bandpass Filter")}</h2>
          <p className={paragraph}>
            {rich(
              t(
                "The bandpass filter is a circuit designed to transmit signals whose frequencies fall within a specific <0>passband</0>, while heavily attenuating frequencies outside this range. It is defined by a low cutoff frequency and a high cutoff frequency . It is fundamental in communication systems for isolating the signal of interest.",
              ),
              [(c) => <strong>{c}</strong>],
            )}
          </p>

          {/* --- PASSIVE FILTERS SECTION --- */}

          <h2 className={h_2}>{t("The Elementary Passive Filters")}</h2>
          <p className={paragraph}>
            {t(
              "Passive filters use only passive components (Resistors, Capacitors, Inductors) and are classified as follows:",
            )}
          </p>

          {/* RC Filter */}
          <h3 className={h_3}>{t("RC Filter (Resistor-Capacitor Filter)")}</h3>
          <p className={paragraph_bar}>
            {rich(
              t(
                "The <0>RC filter</0> is the simplest filter (first order). It is commonly used in low-pass or high-pass configurations. Its simplicity is an asset.",
              ),
              [(c) => <strong>{c}</strong>],
            )}
          </p>

          {/* RL Filter */}
          <h3 className={h_3}>{t("RL Filter (Resistor-Inductor Filter)")}</h3>
          <p className={paragraph_bar}>
            {rich(
              t(
                "The <0>RL filter</0> uses a resistor (R) and an inductor (L). Less common than the RC filter, it is sometimes used in power applications.",
              ),
              [(c) => <strong>{c}</strong>],
            )}
          </p>

          {/* LC Filter */}
          <h3 className={h_3}>{t("LC Filter (Inductor-Capacitor Filter)")}</h3>
          <p className={paragraph_bar}>
            {rich(
              t(
                "The <0>LC filter</0> (or resonant circuit) uses an inductor (L) and a capacitor (C). It can form a higher-order <1>LC bandpass filter</1>. LC filters offer a steeper attenuation slope and are more power-efficient.",
              ),
              [(c) => <strong>{c}</strong>, (c) => <strong>{c}</strong>],
            )}
          </p>

          {/* --- ACTIVE FILTERS SECTION --- */}

          <h2 className={h_2}>{t("Active Filters")}</h2>

          {/* Active Low Pass Filter */}
          <h3 className={h_3}>{t("Active Low-Pass Filter")}</h3>
          <p className={paragraph_bar}>
            {rich(
              t(
                "An <0>active low pass filter</0> incorporates an operational amplifier (Op-Amp). The Op-Amp allows for the addition of <1>voltage gain</1> and improves stage isolation. This allows for the construction of higher-order filters with much steeper attenuation slopes without requiring inductors.",
              ),
              [(c) => <strong>{c}</strong>, (c) => <strong>{c}</strong>],
            )}
          </p>
        </div>{" "}
        <div>
          <div className={calc_wrapper}>
            <h3 className={calc_h_3_title}>
              {t("(Leave one field empty to compute its value)")}
            </h3>
            <div className="mb-6">
              <label
                htmlFor="filter-select"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                {t("Select a filter type:")}
              </label>
              <select
                id="filter-select"
                value={selectedFilter}
                onChange={(e) => setSelectedFilter(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-600"
              >
                {filters.map((filter) => (
                  <option key={filter.value} value={filter.value}>
                    {filter.label}
                  </option>
                ))}
              </select>
            </div>

            {selectedFilter === "LC" && <LC />}
            {selectedFilter === "RC" && <RC />}
            {selectedFilter === "RL" && <RL />}
            {selectedFilter === "RC band pass" && <RCBandPass />}
            {selectedFilter === "LC band pass" && <LCBandPass />}
            {selectedFilter === "Active low pass" && <ActiveLowPassFilter />}
          </div>{" "}
        </div>
      </div>
    </>
  );
};

export default FilterSelector;
