"use client";
import React, { useState } from "react";

interface AppProps {}

const ResistorCode: React.FC<AppProps> = () => {
  const [resistance, setResistance] = useState("");
  const [bandColors, setBandColors] = useState<string[]>(["", "", "", ""]);
  const [multiplier, setMultiplier] = useState(1);
  const [tolerance, setTolerance] = useState("+-20%");

  const colorCodes: { [key: string]: number } = {
    black: 0,
    brown: 1,
    red: 2,
    orange: 3,
    yellow: 4,
    green: 5,
    blue: 6,
    violet: 7,
    gray: 8,
    white: 9,
    gold: 0.1,
    silver: 0.01,
  };

  const colorNames: { [key: string]: string } = {
    black: "Noir",
    brown: "Marron",
    red: "Rouge",
    orange: "Orange",
    yellow: "Jaune",
    green: "Vert",
    blue: "Bleu",
    violet: "Violet",
    gray: "Gris",
    white: "Blanc",
    gold: "Or",
    silver: "Argent",
  };

  const tolerances: { [key: string]: string } = {
    "+-20%": "+-20%",
    "+-10%": "+-10%",
    "+-5%": "+-5%",
  };

  const handleBandColorChange = (bandIndex: number, color: string) => {
    const newBandColors = [...bandColors];
    newBandColors[bandIndex] = color;
    setBandColors(newBandColors);
  };

  const calculateResistance = () => {
    if (bandColors.some((color) => color === "")) {
      setResistance("Veuillez sélectionner toutes les couleurs.");
      return;
    }

    let resistanceValue: number = 0;

    resistanceValue =
      colorCodes[bandColors[0]] * 10 + colorCodes[bandColors[1]];

    resistanceValue *= Math.pow(10, colorCodes[bandColors[2]]);

    if (bandColors[3] === "gold") {
      resistanceValue *= 0.1;
    } else if (bandColors[3] === "silver") {
      resistanceValue *= 0.01;
    }

    setResistance(`${resistanceValue} Ω ${tolerance}`);
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">Calculateur de résistance</h1>

      <div className="mb-4">
        <div className="flex space-x-2">
          {bandColors.map((color, index) => (
            <div
              key={index}
              className={`w-8 h-8 rounded border border-black ${color}`}
            ></div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-5 gap-4 mb-4">
        {Object.keys(colorNames).map((color) => (
          <button
            key={color}
            className={`
              px-4 py-2 rounded text-white font-bold hover:opacity-75 focus:outline-none focus:ring-2 focus:ring-offset-2
              ${color === "black" ? "bg-black" : ""}
              ${color === "brown" ? "bg-brown-500" : ""}
              ${color === "red" ? "bg-red-500" : ""}
              ${color === "orange" ? "bg-orange-500" : ""}
              ${color === "yellow" ? "bg-yellow-500" : ""}
              ${color === "green" ? "bg-green-500" : ""}
              ${color === "blue" ? "bg-blue-500" : ""}
              ${color === "violet" ? "bg-purple-500" : ""}
              ${color === "gray" ? "bg-gray-500" : ""}
              ${color === "white" ? "bg-white text-black" : ""}
              ${color === "gold" ? "bg-yellow-300" : ""}
              ${color === "silver" ? "bg-gray-300" : ""}
            `}
            onClick={() => {
              const nextBandIndex = bandColors.findIndex((c) => c === "");
              if (nextBandIndex !== -1) {
                handleBandColorChange(nextBandIndex, color);
              }
            }}
          >
            {colorNames[color]}
          </button>
        ))}
      </div>

      <button
        className="px-4 py-2 rounded bg-blue-500 hover:bg-blue-700 text-white font-bold mr-2"
        onClick={calculateResistance}
      >
        Calculer
      </button>

      {resistance && (
        <div className="mt-4">
          <h2 className="text-xl font-bold mb-2">Résultat :</h2>
          <p className="text-lg">{resistance}</p>
        </div>
      )}
    </div>
  );
};

export default ResistorCode;
