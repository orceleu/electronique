"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeftIcon } from "lucide-react";
import { appName } from "@/app/constKey/constKey";
import { useRouter } from "next/navigation";
import ReportAndSuggestion from "@/app/clientComponent/reportAndSuggestion";
import { useAuth } from "@/app/auth/context/AuthContext";
import SpeakerNbr1 from "./SpeakerNbr1";
import SpeakerNbr2 from "./SpeakerNbr2";
import SpeackerNbr3 from "./SpeackerNbr3";

const FilterSelector = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>("1");
  const route = useRouter();
  const { isPro, user } = useAuth();
  const filters = [
    { value: "1", label: " 1" },
    { value: "2", label: " 2" },
    { value: "3", label: "3" },
  ];

  return (
    <>
      <br />

      <br />
      <div className="p-2">
        <ReportAndSuggestion
          ispro={isPro}
          userEmail={`${user?.email}`}
          context="Filled in filters calculator "
        />

        <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
          <div>
            <p className="text-xl text-center my-4">
              This speaker crossover calculator will help you design a set of
              amazing sounding speakers. It&apos;ll tell you what capacitors and
              inductors you need to create a passive crossover design for either
              two speakers (a 2-way passive crossover) or three speakers (a
              3-way passive crossover).
            </p>
            <p className="text-xl text-center my-4">
              In the 2-way mode, the calculator uses the impedance of your
              tweeter and woofer to produce a 2-way speaker crossover design. By
              choosing three speakers, it becomes a 3-way crossover calculator,
              in case you also want to incorporate a midrange speaker into your
              design.
            </p>

            <p className="text-xl text-center my-4">
              There are also a couple of additional circuits for a single
              speaker. One to help stabilize the speaker&apos;s impedance as
              frequency changes (Zobel) and another that attenuates the volume
              (L-pad).
            </p>
          </div>
          <div className="border p-2 max-w-md mx-auto bg-white shadow-md rounded-sm mt-[100px]">
            <p className="text-center my-5 font-bold md:text-xl">
              Leave a field blank to calculate its value.
            </p>
            <div className="mb-6">
              <label
                htmlFor="filter-select"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Number of speakers:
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
              <p className="text-[9px] font-bold my-1">
                Choose 2 for a tweeter and a woofer, or 3 for a tweeter, a
                midrange speaker and a woofer.
              </p>
            </div>

            {selectedFilter === "1" && <SpeakerNbr1 />}
            {selectedFilter === "2" && <SpeakerNbr2 />}
            {selectedFilter === "3" && <SpeackerNbr3 />}
          </div>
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
