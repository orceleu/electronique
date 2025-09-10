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
        <p>
          Our suite of tools is designed to simplify your electronic circuit
          design. Quickly calculate cutoff frequencies, component values, and
          the performance of common filters. Available Filters: RC, RL, LC
          (Low-pass/High-pass): Calculate cutoff frequencies for basic passive
          configurations. RC & LC Band-pass: Determine values to isolate a
          specific frequency band. Active Low-pass Filter: Design filters using
          active components for better gain and performance.
        </p>
        <div className="p-2">
          <div className="border p-2 max-w-md mx-auto bg-white shadow-md rounded-sm ">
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
        </div>
      </div>
      <br />
      <br />
      <br />
      <br />
    </>
  );
};

export default FilterSelector;
