"use client";
import { useState, useEffect } from "react";

const FilterCalculator = () => {
  const [filterType, setFilterType] = useState("Pi");
  const [values, setValues] = useState({
    R: "",
    L: "",
    C: "",
    F: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const calculateMissingValue = () => {
    let { R, L, C, F } = values;
    const frequency = F ? parseFloat(F) : 0;

    if (!R && L && C) {
      setValues({
        ...values,
        R: Math.sqrt(parseFloat(L) / parseFloat(C)).toFixed(3),
      });
    } else if (!L && R && C) {
      setValues({
        ...values,
        L: (Math.pow(parseFloat(R), 2) * parseFloat(C)).toFixed(3),
      });
    } else if (!C && R && L) {
      setValues({
        ...values,
        C: (parseFloat(L) / Math.pow(parseFloat(R), 2)).toFixed(9),
      });
    } else if (!F && L && C) {
      setValues({
        ...values,
        F: (
          1 /
          (2 * Math.PI * Math.sqrt(parseFloat(L) * parseFloat(C)))
        ).toFixed(3),
      });
    }
  };

  useEffect(() => {
    calculateMissingValue();
  }, [values]);

  return (
    <div className="p-4 bg-gray-100 rounded-lg shadow-lg max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">
        Calculateur de filtre {filterType}
      </h2>
      <select
        className="mb-4 p-2 border rounded"
        value={filterType}
        onChange={(e) => setFilterType(e.target.value)}
      >
        <option value="Pi">Filtre Pi</option>
        <option value="LC">Filtre LC</option>
        <option value="RC">Filtre RC</option>
      </select>
      <div className="grid gap-2">
        {Object.keys(values).map((key) => (
          <div key={key}>
            <label className="block text-sm font-medium">
              {key} (
              {key === "F" ? "Hz" : key === "L" ? "H" : key === "C" ? "F" : "Ω"}
              )
            </label>
            <input
              type="number"
              name={key}
              onChange={handleChange}
              className="w-full p-2 border rounded"
              placeholder={`Entrez ${key}`}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default FilterCalculator;
