import React, { useState } from "react";

const FourBandsColor: React.FC = () => {
  const [band1, setBand1] = useState<string>("");
  const [band2, setBand2] = useState<string>("");
  const [multiplier, setMultiplier] = useState<string>("");
  const [tolerance, setTolerance] = useState<string>("");

  const colors = [
    { name: "Black", code: "#0B0303", value: "0" },
    { name: "Brown", code: "#4C1A0B", value: "1" },
    { name: "Red", code: "#F60202", value: "2" },
    { name: "Orange", code: "#FF5722", value: "3" },
    { name: "Yellow", code: "#FFC107", value: "4" },
    { name: "Green", code: "#0CF115", value: "5" },
    { name: "Blue", code: "#0228FA", value: "6" },
    { name: "Violet", code: "#D703FB", value: "7" },
    { name: "Gray", code: "#9C9A9A", value: "8" },
    { name: "White", code: "#FDFBFB", value: "9" },
  ];

  const multipliers = [
    { name: "Black", code: "#0B0303", value: "1" },
    { name: "Brown", code: "#4C1A0B", value: "10" },
    { name: "Red", code: "#F60202", value: "100" },
    { name: "Orange", code: "#FF5722", value: "1K" },
    { name: "Yellow", code: "#FFC107", value: "10K" },
    { name: "Green", code: "#0CF115", value: "100K" },
    { name: "Blue", code: "#0228FA", value: "1M" },
  ];

  const tolerances = [
    { name: "Gold", code: "#B18603", value: "±5%" },
    { name: "Silver", code: "#8A8989", value: "±10%" },
  ];

  return (
    <div className="p-4 bg-gray-100 rounded-lg">
      <h2 className="text-xl font-bold mb-4">Four Bands Resistor Calculator</h2>
      <div className="grid grid-cols-4 gap-4">
        {[colors, colors, multipliers, tolerances].map((group, index) => (
          <div key={index}>
            <h3 className="font-semibold">
              {["1st Band", "2nd Band", "Multiplier", "Tolerance"][index]}
            </h3>
            {group.map((color) => (
              <button
                key={color.value}
                className="w-full py-2 my-1 rounded"
                style={{ backgroundColor: color.code }}
                onClick={() => {
                  if (index === 0) setBand1(color.value);
                  if (index === 1) setBand2(color.value);
                  if (index === 2) setMultiplier(color.value);
                  if (index === 3) setTolerance(color.value);
                }}
              >
                {color.name}
              </button>
            ))}
          </div>
        ))}
      </div>
      <div className="mt-4 p-4 bg-white rounded shadow">
        <h3 className="text-lg font-semibold">Calculated Resistance:</h3>
        <p className="text-xl font-bold">
          {band1}
          {band2} {multiplier} Ω {tolerance}
        </p>
      </div>
    </div>
  );
};

export default FourBandsColor;
