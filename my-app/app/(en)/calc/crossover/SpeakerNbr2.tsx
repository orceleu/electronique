"use client";
import { useI18n } from "@/app/i18n/client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeftIcon } from "lucide-react";
import { appName } from "@/app/constKey/constKey";
import { useRouter } from "next/navigation";
import ReportAndSuggestion from "@/app/clientComponent/reportAndSuggestion";
import { useAuth } from "@/app/auth/context/AuthContext";
import FirstOrderButterworth from "./order/2Speaker/firstOrderButterWorth";
import SecondOrderBessel from "./order/2Speaker/secondOrderBessel";
import SecondOrderButterWorth from "./order/2Speaker/secondOrderButterWorth";

const SpeakerNbr2 = () => {
  const { t } = useI18n();
  const [selectedFilter, setSelectedFilter] = useState<string>("1");
  const route = useRouter();
  const filters = [
    { value: "1", label: t("1st Order Butterworth") },
    { value: "2", label: t("2nd Order Bessel") },
    { value: "3", label: t("2nd Order Butterworth") },
    { value: "4", label: t("2nd Order Chebyshev") },
    { value: "5", label: t("2nd Order Linkwitz-Riley") },
    { value: "6", label: t("3rd Order Butterworth") },
    { value: "7", label: t("3rd Order Bessel") },
    { value: "8", label: t("4th Order Bessel") },
    { value: "9", label: t("4th Order Butterworth") },
  ];
  // { value: "2", label: " 1st Order Solen Split -6 db" },

  return (
    <>
      <br />

      <br />
      <div>
        <div className="  w-full mx-auto bg-white   ">
          <div className="mb-6">
            <label
              htmlFor="filter-select"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              {t("Filter type:")}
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

          {selectedFilter === "1" && <FirstOrderButterworth />}
          {selectedFilter === "2" && <SecondOrderBessel />}
          {selectedFilter === "3" && <SecondOrderButterWorth />}
        </div>{" "}
      </div>
      <br />
      <br />
      <br />
      <br />
    </>
  );
};

export default SpeakerNbr2;
