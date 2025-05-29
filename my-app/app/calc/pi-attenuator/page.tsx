"use client";
import { useState } from "react";
import LC from "./LC";
import RC from "./RC";
import RL from "./RL";
import { Button } from "@/components/ui/button";
import { ArrowLeftIcon } from "lucide-react";
import { appName } from "@/app/constKey/constKey";
import { useRouter } from "next/navigation";
import RCBandPass from "./RCbandPass";
import LCBandPass from "./LCBandPass";
import ActiveLowPassFilter from "./RCActif";
import ReportAndSuggestion from "@/app/clientComponent/reportAndSuggestion";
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
      <div className=" flex w-full justify-start fixed top-0 shadow-md bg-white">
        <Button variant="ghost" className="m-2" onClick={() => route.back()}>
          <ArrowLeftIcon />
        </Button>
        <pre className="my-auto mx-auto text-gray-700 font-bold text-center">
          {appName}: Filters calculator.
        </pre>
      </div>
      <br />

      <br />
      <div className="p-2">
        <ReportAndSuggestion
          ispro={isPro}
          userEmail={`${user?.email}`}
          context="Filled in filters calculator "
        />
        <div className="border p-2 max-w-md mx-auto bg-white shadow-md rounded-sm mt-[100px]">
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
      <br />
      <br />
      <br />
      <br />
    </>
  );
};

export default FilterSelector;
