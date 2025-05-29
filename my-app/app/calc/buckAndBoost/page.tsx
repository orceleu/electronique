"use client";
import { useState } from "react";
import Buck from "./Buck";
import Boost from "./Boost";
import { Button } from "@/components/ui/button";
import { ArrowLeftIcon } from "lucide-react";
import { appName } from "@/app/constKey/constKey";
import { useRouter } from "next/navigation";
import ReportAndSuggestion from "@/app/clientComponent/reportAndSuggestion";
import { useAuth } from "@/app/auth/context/AuthContext";

const BuckBoostSelector = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>("Boost");
  const { isPro, user } = useAuth();
  const route = useRouter();
  const filters = [
    { value: "Buck", label: " Buck converter" },
    { value: "Boost", label: " Boost converter" },
  ];

  return (
    <>
      <div className=" flex w-full justify-start fixed top-0 shadow-md bg-white">
        <Button variant="ghost" className="m-2" onClick={() => route.back()}>
          <ArrowLeftIcon />
        </Button>
        <pre className="my-auto mx-auto text-gray-700 font-bold text-center">
          {appName}: Boost/buck calculator.
        </pre>
      </div>
      <br />
      <br />
      <div className="p-2">
        <ReportAndSuggestion
          ispro={isPro}
          userEmail={`${user?.email}`}
          context="Filled in buck/boost calculator "
        />
        <div className="border p-2 max-w-md mx-auto bg-white shadow-md rounded-sm mt-[100px]">
          <p className="text-center my-5 font-bold md:text-xl">
            Please fill in all the fields.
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

          {selectedFilter === "Buck" && <Buck />}
          {selectedFilter === "Boost" && <Boost />}
        </div>{" "}
      </div>
      <br />
      <br />
      <br />
      <br />
    </>
  );
};

export default BuckBoostSelector;
