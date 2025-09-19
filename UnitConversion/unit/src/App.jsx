import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [category, setCategory] = useState("length");
  const [value, setValue] = useState("");
  const [fromUnit, setFromUnit] = useState("");
  const [toUnit, setToUnit] = useState("");
  const [result, setResult] = useState(null);

  // Conversion factors / formulas
  const unitCategories = {
    length: {
      meters: 1,
      kilometers: 1000,
      centimeters: 0.01,
      millimeters: 0.001,
      miles: 1609.34,
      yards: 0.9144,
      feet: 0.3048,
      inches: 0.0254,
    },
    weight: {
      kilograms: 1,
      grams: 0.001,
      milligrams: 0.000001,
      pounds: 0.453592,
      ounces: 0.0283495,
      tons: 1000,
    },
    temperature: {
      Celsius: "C",
      Fahrenheit: "F",
      Kelvin: "K",
    },
  };

  // Conversion logic
  const convert = () => {
    if (value === "" || isNaN(value)) {
      setResult("Enter a valid number!");
      return;
    }

    const val = parseFloat(value);

    // Temperature special case
    if (category === "temperature") {
      let converted;
      if (fromUnit === "Celsius" && toUnit === "Fahrenheit")
        converted = (val * 9) / 5 + 32;
      else if (fromUnit === "Fahrenheit" && toUnit === "Celsius")
        converted = ((val - 32) * 5) / 9;
      else if (fromUnit === "Celsius" && toUnit === "Kelvin")
        converted = val + 273.15;
      else if (fromUnit === "Kelvin" && toUnit === "Celsius")
        converted = val - 273.15;
      else if (fromUnit === "Fahrenheit" && toUnit === "Kelvin")
        converted = ((val - 32) * 5) / 9 + 273.15;
      else if (fromUnit === "Kelvin" && toUnit === "Fahrenheit")
        converted = ((val - 273.15) * 9) / 5 + 32;
      else converted = val; // same unit

      setResult(`${val} ${fromUnit} = ${converted.toFixed(2)} ${toUnit}`);
      return;
    }

    // Length & Weight generic formula
    const base = val * unitCategories[category][fromUnit]; // convert to base unit
    const converted = base / unitCategories[category][toUnit];
    setResult(`${val} ${fromUnit} = ${converted.toFixed(4)} ${toUnit}`);
  };

  return (
    <div className="app">
      <h1 className="title">🌍 Multi Unit Converter</h1>

      {/* Category Selector */}
      <div className="category-box">
        <label>Select Category:</label>
        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setFromUnit("");
            setToUnit("");
            setResult(null);
          }}
        >
          <option value="length">Length</option>
          <option value="weight">Weight</option>
          <option value="temperature">Temperature</option>
        </select>
      </div>

      {/* Converter Box */}
      <div className="converter-box">
        <input
          type="number"
          placeholder="Enter value"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />

        <div className="selectors">
          <select
            value={fromUnit}
            onChange={(e) => setFromUnit(e.target.value)}
          >
            <option value="">From Unit</option>
            {Object.keys(unitCategories[category]).map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>

          <span className="arrow">➡️</span>

          <select value={toUnit} onChange={(e) => setToUnit(e.target.value)}>
            <option value="">To Unit</option>
            {Object.keys(unitCategories[category]).map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </div>

        <button onClick={convert}>Convert</button>
        {result && <p className="result">{result}</p>}
      </div>
    </div>
  );
}
