"use client";

import { useState } from "react";

export default function Home() {
  const [carKm, setCarKm] = useState("");
  const [electricity, setElectricity] = useState("");
  const [result, setResult] = useState<number | null>(null);

  const calculateFootprint = () => {
    const carEmission = Number(carKm) * 0.21;
    const electricityEmission = Number(electricity) * 0.82;

    const total = carEmission + electricityEmission;

    setResult(Number(total.toFixed(2)));
  };

  return (
    <main className="min-h-screen bg-green-50">
      <nav className="flex justify-between items-center p-6 bg-green-700 text-white">
        <h1 className="text-2xl font-bold">🌿 Prakriti AI</h1>
      </nav>

      <section className="text-center py-12">
        <h1 className="text-5xl font-bold text-green-800">
          Track. Reduce. Sustain.
        </h1>

        <p className="mt-4 text-lg text-gray-700">
          Calculate your carbon footprint and receive sustainability insights.
        </p>
      </section>

      <section className="max-w-xl mx-auto bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold mb-6 text-center">
          Carbon Footprint Calculator
        </h2>

        <div className="mb-4">
          <label className="block mb-2">
            Distance Travelled by Car (km)
          </label>

          <input
            type="number"
            value={carKm}
            onChange={(e) => setCarKm(e.target.value)}
            className="w-full border p-3 rounded-lg"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2">
            Electricity Used (kWh)
          </label>

          <input
            type="number"
            value={electricity}
            onChange={(e) => setElectricity(e.target.value)}
            className="w-full border p-3 rounded-lg"
          />
        </div>

        <button
          onClick={calculateFootprint}
          className="w-full bg-green-700 text-white p-3 rounded-lg"
        >
          Calculate My Footprint
        </button>

        {result !== null && (
          <div className="mt-6 text-center">
            <h3 className="text-2xl font-bold text-green-700">
              {result} kg CO₂
            </h3>

            <p>Your estimated carbon footprint.</p>
          </div>
        )}
      </section>
    </main>
  );
}