"use client";
import { useState } from "react";
import LC from "./LC";
import RC from "./RC";
import RL from "./RL";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import RCBandPass from "./RCbandPass";
import LCBandPass from "./LCBandPass";
import ActiveLowPassFilter from "./RCActif";
import { useAuth } from "@/app/auth/context/AuthContext";
import AutoPromotion from "@/app/clientComponent/autoPromotion";

const FilterSelector = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>("LC");
  const route = useRouter();
  const { isPro, user } = useAuth();
  const filters = [
    { value: "LC", label: " LC Filter" },
    { value: "RC", label: " RC Filter" },
    { value: "RL", label: "RL Filter" },
    { value: "RC band pass", label: "RC band Pass Filter" },
    { value: "LC band pass", label: "LC band pass Filter" },
    { value: "Active low pass", label: "Active low pass filter(first order)" },
  ];

  return (
    <>
      <br />

      <br />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="mx-auto max-w-4xl p-6 text-gray-700 leading-relaxed break-words">
          {/* MAIN TITLE - H1 */}
          <h1 className="text-4xl font-bold mb-6">
            Electronic Filter Calculator Tools.
          </h1>

          {/* INTRODUCTION */}
          <p className="mb-6">
            Our platform offers a comprehensive set of tools, centered on the{" "}
            <strong>bandpass filter calculator</strong>, essential for designing
            and analyzing electronic filtering circuits.
          </p>

          <p className="mb-8">
            This multifunctional tool also includes evaluation functions for the
            following common filtering architectures: <strong>RC filter</strong>
            , <strong>RL filter</strong>, <strong>LC filter</strong>, and{" "}
            <strong>active low pass filter</strong>. The{" "}
            <strong>LC bandpass filter</strong> is one of the types of filters
            for which our calculator is optimized.
          </p>

          {/* --- BANDPASS FILTER SECTION --- */}
          <AutoPromotion />
          <h2 className="text-3xl font-semibold mt-8 mb-4 border-b-2 pb-1 text-gray-800">
            The Bandpass Filter
          </h2>
          <p className="mb-6">
            The bandpass filter is a circuit designed to transmit signals whose
            frequencies fall within a specific <strong>passband</strong>, while
            heavily attenuating frequencies outside this range. It is defined by
            a low cutoff frequency and a high cutoff frequency . It is
            fundamental in communication systems for isolating the signal of
            interest.
          </p>

          {/* --- PASSIVE FILTERS SECTION --- */}

          <h2 className="text-3xl font-semibold mt-8 mb-4 border-b-2 pb-1 text-gray-800">
            The Elementary Passive Filters
          </h2>
          <p className="mb-6">
            Passive filters use only passive components (Resistors, Capacitors,
            Inductors) and are classified as follows:
          </p>

          {/* RC Filter */}
          <h3 className="text-xl font-medium mt-6 mb-2">
            RC Filter (Resistor-Capacitor Filter)
          </h3>
          <p className="mb-4 pl-4 border-l-4 border-gray-300">
            The <strong>RC filter</strong> is the simplest filter (first order).
            It is commonly used in low-pass or high-pass configurations. Its
            simplicity is an asset.
          </p>

          {/* RL Filter */}
          <h3 className="text-xl font-medium mt-6 mb-2">
            RL Filter (Resistor-Inductor Filter)
          </h3>
          <p className="mb-4 pl-4 border-l-4 border-gray-300">
            The <strong>RL filter</strong> uses a resistor (R) and an inductor
            (L). Less common than the RC filter, it is sometimes used in power
            applications.
          </p>

          {/* LC Filter */}
          <h3 className="text-xl font-medium mt-6 mb-2">
            LC Filter (Inductor-Capacitor Filter)
          </h3>
          <p className="mb-4 pl-4 border-l-4 border-gray-300">
            The <strong>LC filter</strong> (or resonant circuit) uses an
            inductor (L) and a capacitor (C). It can form a higher-order{" "}
            <strong>LC bandpass filter</strong>. LC filters offer a steeper
            attenuation slope and are more power-efficient.
          </p>

          {/* --- ACTIVE FILTERS SECTION --- */}

          <h2 className="text-3xl font-semibold mt-8 mb-4 border-b-2 pb-1 text-gray-800">
            Active Filters
          </h2>

          {/* Active Low Pass Filter */}
          <h3 className="text-xl font-medium mt-6 mb-2">
            Active Low Pass Filter
          </h3>
          <p className="mb-4 pl-4 border-l-4 border-gray-300">
            An <strong>active low pass filter</strong> incorporates an
            operational amplifier (Op-Amp). The Op-Amp allows for the addition
            of <strong>voltage gain</strong> and improves stage isolation. This
            allows for the construction of higher-order filters with much
            steeper attenuation slopes without requiring inductors.
          </p>
        </div>{" "}
        <div className="p-2">
          <div className="border p-2 max-w-md mx-auto bg-white shadow-md rounded-md ">
            <p className="text-center my-5 font-bold md:text-xl">
              Leave a field blank to calculate its value.
            </p>
            <div className="mb-6">
              <label
                htmlFor="filter-select"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Select a filter type:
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
        </div>{" "}
      </div>
      <br />
      <br />
      <br />
      <br />
    </>
  );
};

export default FilterSelector;
